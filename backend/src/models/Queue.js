const mongoose = require('mongoose');

const queueSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    strategy: { type: String, enum: ['ringall', 'roundrobin', 'leastrecent', 'fewestcalls', 'random', 'rrmemory'], default: 'ringall' },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    musicOnHold: { type: String, default: 'default' },
    timeout: { type: Number, default: 60 }, // Seconds before divert
    maxlen: { type: Number, default: 0 }, // Max callers in queue (0 = unlimited)
    description: { type: String }
}, { timestamps: true });

const Queue = mongoose.model('Queue', queueSchema);
module.exports = Queue;
