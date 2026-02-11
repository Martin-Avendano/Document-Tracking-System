const Document = require('../models/documentModel');
const mongoose = require('mongoose');

// GET all workouts
const getDocuments = async (req, res) => {
        const documents = await Document.find({}).sort({ createdAt: -1 });  
        res.status(200).json(documents);
};

// GET a single workout
const getDocumentID = async (req, res) => {
    const { id } = req.params;  

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such document' });
    }

    const document = await Document.findById(id);

    if (!document) {
        return res.status(404).json({ error: 'No such document' });
    }
    res.status(200).json(document);
};

// POST a new workout
const createDocument = async (req, res) => {
    const { name, year, types } = req.body; 

    //add doc to db
    try {
        const document = await Document.create({ name, year, types });
        res.status(201).json(document);
    } catch (error) {
        console.error('Error creating document:', error);
        return res.status(400).json({ error: error.message });
    }
    // Create a new document instance
    res.json({ message: 'Create a new workout' });
};

// DELETE a workout
const deleteDocument = async (req, res) => {   
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such document' });
    }

    const document = await Document.findOneAndDelete({ _id: id });

    if (!document) {
        return res.status(400).json({ error: 'No such document' });
    }       
    res.status(200).json(document);
};
// Update a workout
const updateDocument = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such document' });
    }
    
    const document = await Document.findOneAndUpdate({ _id: id }, {
        ...req.body
    }, { new: true });

    if (!document) {
        return res.status(400).json({ error: 'No such document' });
    }
    res.status(200).json(document);
}

module.exports = {
    getDocuments,
    getDocumentID,
    createDocument,
    deleteDocument,
    updateDocument
}

