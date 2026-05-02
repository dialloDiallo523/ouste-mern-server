 const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// --- MIDDLEWARES ---
app.use(cors());
app.use(express.json());

// --- CONNEXION BDD ---
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connecté (KORI SYSTEMS)'))
  .catch(err => console.error('❌ Erreur de connexion:', err));

// --- MODÈLE ---
const ClientSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  telephone: String,
  ville: { type: String, default: "Conakry" },
  date: { type: Date, default: Date.now }
});
const Client = mongoose.model('Client', ClientSchema);

// --- ROUTES ---

// Récupérer tous les clients
app.get('/api/clients', async (req, res) => {
  try {
    const clients = await Client.find().sort({ date: -1 });
    res.json(clients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Ajouter un client
app.post('/api/clients', async (req, res) => {
  const nouveauClient = new Client({
    nom: req.body.nom,
    telephone: req.body.telephone,
    ville: req.body.ville
  });
  try {
    const sauvegarde = await nouveauClient.save();
    res.status(201).json(sauvegarde);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Supprimer un client
app.delete('/api/clients/:id', async (req, res) => {
  try {
    await Client.findByIdAndDelete(req.params.id);
    res.json({ message: "Succès" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur actif sur http://localhost:${PORT}`);
});