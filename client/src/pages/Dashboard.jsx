import { useEffect, useState } from 'react';
import api from '../services/api';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState({ title: '', content: '' });

  // 1. Charger les notes
  const fetchNotes = async () => {
    try {
      const res = await api.get('/notes');
      setNotes(res.data);
    } catch (err) {
      console.error("Erreur chargement", err);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  // 2. Créer une note
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/notes', newNote);
      setNewNote({ title: '', content: '' }); // Reset
      fetchNotes(); // Recharger la liste
    } catch (err) {
      alert("Erreur lors de la création");
    }
  };

  // 3. Supprimer une note
  const handleDelete = async (id) => {
    if (window.confirm("Supprimer cette note ?")) {
      try {
        await api.delete(`/notes/${id}`);
        fetchNotes();
      } catch (err) {
        alert("Erreur suppression");
      }
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Mon Éditeur de Notes</h2>
      
      {/* Formulaire de création */}
      <form onSubmit={handleCreate} style={styles.form}>
        <input 
          type="text" 
          placeholder="Titre de la note" 
          value={newNote.title}
          onChange={(e) => setNewNote({...newNote, title: e.target.value})}
          required 
        />
        <textarea 
          placeholder="Contenu..." 
          value={newNote.content}
          onChange={(e) => setNewNote({...newNote, content: e.target.value})}
          required 
        />
        <button type="submit">Ajouter la note</button>
      </form>

      <hr />

      {/* Liste des notes */}
      <div className="notes-list">
        {notes.map(note => (
          <div key={note._id} style={styles.noteCard}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <button onClick={() => handleDelete(note._id)} style={styles.deleteBtn}>Supprimer</button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  form: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' },
  noteCard: { border: '1px solid #ccc', padding: '10px', marginBottom: '10px', borderRadius: '5px', position: 'relative' },
  deleteBtn: { backgroundColor: '#ff4444', color: 'white', border: 'none', cursor: 'pointer' }
};

export default Dashboard;