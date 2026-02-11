const express = require('express');
const { 
    getDocuments,
    getDocumentID,
    createDocument,
    deleteDocument,
    updateDocument
} = require('../controllers/documentController');

const router = express.Router();



// GET all workouts
router.get('/', getDocuments);

// GET a single workout
router.get('/:id', getDocumentID);

// POST a new workout
router.post('/', createDocument); 

// DELETE a workout
router.delete('/:id', deleteDocument);

// Update a workout
router.patch('/:id', updateDocument);

module.exports = router;
