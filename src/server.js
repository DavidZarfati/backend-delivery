require('dotenv').config();
const express = require('express');
const pool = require('./config/db');
const quiet = process.env.QUIET === 'true' || (process.env.quiet === 'true');
const app = express();

app.use(express.json());

(async () => {
    try {
        await pool.getConnection();
        if (!quiet) console.log('Connesso al database MySQL');
    } catch (err) {
        if (!quiet) console.error('Errore connessione DB:', err.message);
    }
})();

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});


const restaurantsRoutes = require('./routes/restaurants.routes');
const authRoutes = require('./routes/auth.routes');
app.use('/api/restaurants', restaurantsRoutes);
app.use('/api/auth', authRoutes);

app.use((req, res, next) => {
    res.status(404).json({ error: 'Not found' });
});
app.use((err, req, res, next) => {
    if (!quiet) console.error(err);
    res.status(err.status || 500).json({ error: err.message || 'Server error' });
});
const port = process.env.PORT || 3000;
app.listen(port, () => {
    if (!quiet) console.log(`Server in ascolto sulla porta ${port}`);
});
