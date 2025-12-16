const express = require('express');
const router = express.Router();
const sustainabilityService = require('../services/sustainabilityService');

// Get all initiatives
router.get('/initiatives', (req, res) => {
    res.json(sustainabilityService.getAllInitiatives());
});

// Get a specific initiative
router.get('/initiatives/:id', (req, res) => {
    const initiative = sustainabilityService.getInitiativeById(req.params.id);
    if (initiative) {
        res.json(initiative);
    } else {
        res.status(404).json({ message: 'Initiative not found' });
    }
});

// Create a new initiative
router.post('/initiatives', (req, res) => {
    const newInitiative = sustainabilityService.createInitiative(req.body);
    res.status(201).json(newInitiative);
});

// Update an initiative
router.put('/initiatives/:id', (req, res) => {
    const updatedInitiative = sustainabilityService.updateInitiative(req.params.id, req.body);
    if (updatedInitiative) {
        res.json(updatedInitiative);
    } else {
        res.status(404).json({ message: 'Initiative not found' });
    }
});

// Delete an initiative
router.delete('/initiatives/:id', (req, res) => {
    const deleted = sustainabilityService.deleteInitiative(req.params.id);
    if (deleted) {
        res.status(204).send();
    } else {
        res.status(404).json({ message: 'Initiative not found' });
    }
});

module.exports = router;