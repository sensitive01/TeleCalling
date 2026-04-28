const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ['admin', 'supervisor', 'agent', 'qa'],
        default: 'agent'
    },
    extension: { type: String, unique: true }, // SIP Extension
    sipPassword: { type: String }, // Encrypted or plain depending on Asterisk auth method
    status: {
        type: String,
        enum: ['available', 'busy', 'break', 'offline'],
        default: 'offline'
    },
    skills: [{ type: String }],
    createdAt: { type: Date, default: Date.now }
});

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
module.exports = User;
