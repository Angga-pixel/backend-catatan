const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000; // Kita pakai port 5000 agar aman

app.use(cors()); 
app.use(express.json());

let notes = []; // Database sementara

app.get('/api/notes', (req, res) => res.json(notes));

app.post('/api/notes', (req, res) => {
    const { title, content } = req.body;
    const newId = notes.length > 0 ? Math.max(...notes.map(n => n.id)) + 1 : 1;
    const newNote = { id: newId, title, content, date: new Date().toLocaleDateString('id-ID') };
    notes.unshift(newNote); 
    res.status(201).json(newNote);
});

app.put('/api/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title, content } = req.body;
    const noteIndex = notes.findIndex(n => n.id === id);
    if (noteIndex !== -1) {
        notes[noteIndex] = { ...notes[noteIndex], title, content };
        res.json(notes[noteIndex]);
    }
});

app.delete('/api/notes/:id', (req, res) => {
    notes = notes.filter(n => n.id !== parseInt(req.params.id));
    res.json({ message: "Dihapus" });
});

app.listen(PORT, () => {
    console.log(`🚀 Server Backend aktif di http://localhost:${PORT}`);
});