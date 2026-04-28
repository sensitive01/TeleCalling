const mongoose = require('mongoose');

const dispositionSchema = new mongoose.Schema({
    code: { type: String, required: true, unique: true },
    label: { type: String, required: true },
    description: { type: String },
    type: { type: String, enum: ['success', 'failure', 'retry'], default: 'success' }
});

module.exports = mongoose.model('Disposition', dispositionSchema);
