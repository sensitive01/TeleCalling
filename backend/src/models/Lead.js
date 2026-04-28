const mongoose = require('mongoose');

const leadSchema = mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    status: { type: String, enum: ['New', 'Contacted', 'Interested', 'Closed', 'DNC'], default: 'New' },
    source: { type: String, default: 'Manual' },
    assignedAgent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    notes: { type: String }
}, {
    timestamps: true
});

module.exports = mongoose.model('Lead', leadSchema);
