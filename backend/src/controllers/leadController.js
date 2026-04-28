const Lead = require('../models/Lead');

// @desc    Get all leads
// @route   GET /api/leads
// @access  Private
const getLeads = async (req, res) => {
    const leads = await Lead.find({}).sort({ createdAt: -1 });
    res.json(leads);
};

// @desc    Create a new lead
// @route   POST /api/leads
// @access  Private
const createLead = async (req, res) => {
    const { name, phone, email, source } = req.body;

    const lead = await Lead.create({
        name,
        phone,
        email,
        source
    });

    res.status(201).json(lead);
};

// @desc    Update lead status
// @route   PUT /api/leads/:id
// @access  Private
const updateLead = async (req, res) => {
    const lead = await Lead.findById(req.params.id);

    if (lead) {
        lead.status = req.body.status || lead.status;
        lead.notes = req.body.notes || lead.notes;

        const updatedLead = await lead.save();
        res.json(updatedLead);
    } else {
        res.status(404).json({ message: 'Lead not found' });
    }
};

module.exports = { getLeads, createLead, updateLead };
