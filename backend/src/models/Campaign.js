const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ['preview', 'predictive', 'manual'], default: 'manual' },
    leads: [{
        phoneNumber: String,
        name: String,
        status: { type: String, enum: ['new', 'called', 'converted', 'failed'], default: 'new' }
    }],
    agents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    script: { type: String },
    startDate: { type: Date },
    endDate: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Campaign', campaignSchema);
