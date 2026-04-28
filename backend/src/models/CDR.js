const mongoose = require('mongoose');

const cdrSchema = new mongoose.Schema({
    callId: { type: String, required: true, unique: true },
    caller: { type: String, required: true },
    callee: { type: String, required: true },
    agentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    queueId: { type: mongoose.Schema.Types.ObjectId, ref: 'Queue' },
    direction: { type: String, enum: ['inbound', 'outbound'], required: true },
    startTime: { type: Date, default: Date.now },
    answerTime: { type: Date },
    endTime: { type: Date },
    duration: { type: Number }, // in seconds
    status: { type: String, enum: ['answered', 'missed', 'abandoned', 'busy', 'failed'], default: 'missed' },
    recordingUrl: { type: String },
    disposition: { type: String },
    notes: { type: String }
}, { timestamps: true });

const CDR = mongoose.model('CDR', cdrSchema);
module.exports = CDR;
