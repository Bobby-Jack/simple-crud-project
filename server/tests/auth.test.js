const request = require('supertest');
const express = require('express');
const auth = require('../middleware/auth');

const app = express();
app.use(express.json());

// Route de test protégée par notre middleware
app.get('/api/test-auth', auth, (req, res) => {
    res.status(200).json({ msg: 'Succès !' });
});

describe('Middleware d\'authentification', () => {
    it('devrait retourner 401 si aucun token n\'est fourni', async () => {
        const res = await request(app).get('/api/test-auth');
        expect(res.statusCode).toEqual(401);
        expect(res.body.msg).toBe('Pas de token, accès refusé');
    });

    it('devrait retourner 401 si le token est invalide', async () => {
        const res = await request(app)
            .get('/api/test-auth')
            .set('x-auth-token', 'token-bidon');
        expect(res.statusCode).toEqual(401);
    });
});