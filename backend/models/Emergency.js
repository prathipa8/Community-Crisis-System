const mongoose = require('mongoose');

const emergencySchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false, // Made optional for guest reporting
    },
    name: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    emergency_type: {
        type: String,
        required: true,
    },
    requiredSkill: {
        type: String,
    },
    location: {
        type: String,
        required: true,
    },
    coordinates: {
        lat: { type: Number },
        lng: { type: Number }
    },
    assigned_volunteer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Volunteer',
        default: null,
    },
    status: {
        type: String,
        enum: ['Pending', 'Assigned', 'Resolved'],
        default: 'Pending',
    },
}, { timestamps: true });

module.exports = mongoose.model('Emergency', emergencySchema);
