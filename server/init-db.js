// Connexion à la base technova_notes
db = db.getSiblingDB('technova_notes');

// On vide les collections pour partir de zéro
db.users.drop();
db.notes.drop();

// Insertion de l'utilisateur de test (id fixe pour le lien)
const userId = ObjectId();
db.users.insertOne({
    _id: userId,
    username: "technova_admin",
    password: "$2a$10$X72k.O.Z196nE2Y.gq1zOuY1N.mU9I7K2n1N2n2n2n2n2n2n2n2n2" // password123
});

// Insertion de la note associée
db.notes.insertOne({
    user: userId,
    title: "Première Note TechNova",
    content: "Ceci est une note de test générée automatiquement par Docker Compose.",
    date: new Date()
});

print("Base de données TechNova peuplée avec succès !");