const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

// Middleware per processare i dati JSON inviati nei POST
app.use(express.json());

// 1. SERVIRE FILE STATICI
// Questo rende accessibile tutto ciò che è dentro la cartella "public"
// Se vai su http://localhost:3000/ vedrai index.html in automatico
app.use(express.static('post'));

// 2. ROTTA API SEMPLICE (GET)
app.get('/api/info', (req, res) => {
    res.json({ messaggio: "Benvenuto nelle API!", versione: "1.0.0" });
});

app.post('/invia-dati', (req, res) => {
    console.log(req.body); // Qui vedrai i dati che arrivano dal form nel terminale
    res.json({ 
        messaggio: "Dati ricevuti con successo via POST!", 
        datiRicevuti: req.body 
    });
});

// Mantieni pure questa se vuoi che funzioni anche scrivendo l'indirizzo a mano
app.get('/invia-dati', (req, res) => {
    res.json({ messaggio: "Siamo in una GET, non hai inviato un form." });
});

app.listen(PORT, () => {
    console.log(`Server in esecuzione su http://localhost:${PORT}`);
});

