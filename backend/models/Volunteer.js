const mongoose = require('mongoose');

const volunteerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    skill: {
        type: String,
        required: true,
    },
    area: {
        type: String,
        required: true,
    },
    availability: {
        type: Boolean,
        default: true,
    },
    idType: { type: String },
    idNumber: { type: String },
    idDocUrl: { type: String },
    certDocUrl: { type: String },
    photoUrl: { type: String },
    verificationStatus: {
        type: String,
        default: 'Pending',
    }
}, { timestamps: true });

module.exports = mongoose.model('Volunteer', volunteerSchema);
