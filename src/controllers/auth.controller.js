const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const createError = require('../utils/createError');

exports.register = async (req, res, next) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return next(createError(400, 'Username e password richiesti'));
        }
        const [existing] = await pool.query('SELECT id FROM users WHERE username = ?', [username]);
        if (existing.length > 0) {
            return next(createError(409, 'Username già esistente'));
        }
        const hash = await bcrypt.hash(password, 10);
        await pool.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, hash]);
        res.status(201).json({ message: 'Registrazione avvenuta con successo' });
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return next(createError(400, 'Username e password richiesti'));
        }
        const [users] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
        const user = users[0];
        if (!user) {
            return next(createError(401, 'Credenziali non valide'));
        }
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return next(createError(401, 'Credenziali non valide'));
        }
        const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    } catch (err) {
        next(err);
    }
};
