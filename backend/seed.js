const connectDB = require('./config/db');
require('dotenv').config();
const mongoose = require('mongoose');
const Volunteer = require('./models/Volunteer');

const seedVolunteers = [
    { name: "Amit Kumar", skill: "Swimmer", area: "Mumbai", availability: true },
    { name: "Priya Sharma", skill: "Doctor", area: "Delhi", availability: true },
    { name: "Rahul Singh", skill: "Driver", area: "Bangalore", availability: true },
    { name: "Sneha Patel", skill: "First Aid", area: "Ahmedabad", availability: true },
    { name: "Vikram Reddy", skill: "Electrician", area: "Hyderabad", availability: true },
    { name: "Anjali Gupta", skill: "Swimmer", area: "Chennai", availability: true },
    { name: "Karan Malhotra", skill: "First Aid", area: "Pune", availability: true },
    { name: "Neha Verma", skill: "Doctor", area: "Kolkata", availability: true },
    { name: "Suresh Iyer", skill: "Electrician", area: "Jaipur", availability: true },
    { name: "Meera Das", skill: "Driver", area: "Lucknow", availability: true },
    { name: "Sunil Dutt", skill: "Swimmer", area: "Delhi", availability: true }
];

async function seed() {
    try {
        await connectDB();
        await Volunteer.deleteMany({});
        await Volunteer.insertMany(seedVolunteers);
        console.log('dummy volunteers inserted!');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
seed();
