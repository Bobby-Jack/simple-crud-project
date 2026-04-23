const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Note = require('../models/Note');

// @route   GET api/notes
// @desc    Récupérer toutes les notes de l'utilisateur connecté
router.get('/', auth, async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user.id }).sort({ date: -1 });
        res.json(notes);
    } catch (err) {
        res.status(500).send('Erreur serveur');
    }
});

// @route   POST api/notes
// @desc    Ajouter une nouvelle note
router.post('/', auth, async (req, res) => {
    const { title, content } = req.body;
    try {
        const newNote = new Note({
            title,
            content,
            user: req.user.id
        });
        const note = await newNote.save();
        res.json(note);
    } catch (err) {
        res.status(500).send('Erreur serveur');
    }
});

// @route   DELETE api/notes/:id
// @desc    Supprimer une note
router.delete('/:id', auth, async (req, res) => {
    try {
        let note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json({ msg: 'Note non trouvée' });

        // Vérifier que l'utilisateur possède la note
        if (note.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Non autorisé' });
        }

        await Note.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Note supprimée' });
    } catch (err) {
        res.status(500).send('Erreur serveur');
    }
});

module.exports = router;