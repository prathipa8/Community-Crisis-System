require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Models
const User = require('./models/User');
const Volunteer = require('./models/Volunteer');
const Emergency = require('./models/Emergency');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to Database
connectDB();

// Routes

// 1. Create a User (Helper route for testing)
app.post('/api/users', async (req, res) => {
    try {
        const user = new User(req.body);
        const savedUser = await user.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 2. Add a Volunteer
app.post('/api/volunteers', async (req, res) => {
    try {
        const { name, skill, area, phone, email, registerAs, teamName, idType, idNumber, idDocUrl, certDocUrl, photoUrl } = req.body;
        const volunteer = new Volunteer({
            name,
            skill,
            area,
            phone,
            email,
            registerAs,
            teamName,
            idType,
            idNumber,
            idDocUrl,
            certDocUrl,
            photoUrl,
            verificationStatus: 'Pending'
        });
        const savedVolunteer = await volunteer.save();
        res.status(201).json(savedVolunteer);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 3. Get all volunteers (Filtered by verificationStatus optional)
app.get('/api/volunteers', async (req, res) => {
    try {
        const { status } = req.query;
        let query = {};
        if (status) {
            query.verificationStatus = status;
        }
        const volunteers = await Volunteer.find(query);
        res.json(volunteers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3b. Verify a Volunteer
app.put('/api/volunteers/:id/verify', async (req, res) => {
    try {
        const { action } = req.body; // 'Approve' or 'Reject'
        const volunteer = await Volunteer.findById(req.params.id);
        if (!volunteer) return res.status(404).json({ message: 'Volunteer not found' });

        if (action === 'Approve') {
            volunteer.verificationStatus = 'Approved';
        } else if (action === 'Reject') {
            volunteer.verificationStatus = 'Rejected';
        } else {
            return res.status(400).json({ message: 'Invalid action' });
        }

        await volunteer.save();
        res.json(volunteer);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 4. Request Help (Raise an Emergency)
app.post('/api/emergencies', async (req, res) => {
    try {
        const { user_id, name, phone, description, emergency_type, location, coordinates } = req.body;

        // Find a matching volunteer:
        // 1. Available
        // 2. Same area
        // 3. Skill matches emergency_type
        // 4. MUST be Approved (RespondNet logic)
        const matchingVolunteer = await Volunteer.findOne({
            availability: true,
            area: location,
            verificationStatus: 'Approved'
        });

        let assigned_volunteer = null;
        let status = 'Pending';

        if (matchingVolunteer) {
            assigned_volunteer = matchingVolunteer._id;
            status = 'Assigned';

            // Mark volunteer as busy
            matchingVolunteer.availability = false;
            await matchingVolunteer.save();
        }

        // Create new Emergency
        const emergency = new Emergency({
            user_id,
            name,
            phone,
            description,
            emergency_type,
            requiredSkill: emergency_type, 
            location,
            coordinates,
            assigned_volunteer,
            status
        });

        const savedEmergency = await emergency.save();
        res.status(201).json(savedEmergency);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 5. Get all emergencies (For Admin)
app.get('/api/emergencies', async (req, res) => {
    try {
        const emergencies = await Emergency.find().populate('user_id').populate('assigned_volunteer');
        res.json(emergencies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 6. Assign a volunteer to an emergency
app.patch('/api/emergencies/:id/assign', async (req, res) => {
    try {
        const { volunteer_id } = req.body;

        const emergency = await Emergency.findById(req.params.id);
        if (!emergency) return res.status(404).json({ message: 'Emergency not found' });

        const volunteer = await Volunteer.findById(volunteer_id);
        if (!volunteer) return res.status(404).json({ message: 'Volunteer not found' });

        emergency.assigned_volunteer = volunteer_id;
        emergency.status = 'Assigned';
        await emergency.save();

        // Update volunteer status
        volunteer.availability = false;
        await volunteer.save();

        res.json(emergency);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 7. Decline an emergency and reassign
app.patch('/api/emergencies/:id/decline', async (req, res) => {
    try {
        const emergency = await Emergency.findById(req.params.id);
        if (!emergency) return res.status(404).json({ message: 'Emergency not found' });

        if (emergency.assigned_volunteer) {
            // Free up the current volunteer
            const currentVolunteer = await Volunteer.findById(emergency.assigned_volunteer);
            if (currentVolunteer) {
                currentVolunteer.availability = true;
                await currentVolunteer.save();
            }
        }

        // Try to find NEXT available volunteer in the same location
        // We exclude the volunteer who just declined
        const nextVolunteer = await Volunteer.findOne({
            _id: { $ne: emergency.assigned_volunteer },
            availability: true,
            area: emergency.location,
        });

        if (nextVolunteer) {
            emergency.assigned_volunteer = nextVolunteer._id;
            emergency.status = 'Assigned';

            nextVolunteer.availability = false;
            await nextVolunteer.save();
        } else {
            emergency.assigned_volunteer = null;
            emergency.status = 'Pending'; // Put back in queue
        }

        await emergency.save();
        res.json(emergency);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 8. Update Emergency Status (Accept / Reject / Resolved)
app.patch('/api/emergencies/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const emergency = await Emergency.findById(req.params.id);
        if (!emergency) return res.status(404).json({ message: 'Emergency not found' });

        if (status === 'Rejected') {
            emergency.status = 'Pending';
            
            // Re-free the volunteer if they rejected it
            if (emergency.assigned_volunteer) {
                 const volunteer = await Volunteer.findById(emergency.assigned_volunteer);
                 if (volunteer) {
                     volunteer.availability = true;
                     await volunteer.save();
                 }
            }
            emergency.assigned_volunteer = null;
        } else {
            // Can be 'Accepted' or 'Resolved'
            emergency.status = status;
        }

        await emergency.save();
        res.json(emergency);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 9. Match Volunteers Core Logic
app.post('/api/match-volunteer', async (req, res) => {
    try {
        const { emergency_id } = req.body;
        const emergency = await Emergency.findById(emergency_id);
        if (!emergency) return res.status(404).json({ message: 'Emergency not found' });

        const requiredSkill = emergency.requiredSkill || emergency.emergency_type;

        // Find all volunteers who have matching skill, are in same area, and available, and APPROVED
        const matchedVolunteers = await Volunteer.find({
            skill: requiredSkill,
            area: emergency.location,
            availability: true,
            verificationStatus: 'Approved'
        });

        res.json(matchedVolunteers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
