require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connexion MongoDB (Utilise une variable d'env pour la sécurité 5.9)
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connecté...'))
    .catch(err => console.log(err));

// Définition des Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));