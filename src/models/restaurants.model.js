const pool = require('../config/db');

exports.findAll = async () => {
    const [rows] = await pool.query('SELECT * FROM restaurants');
    return rows;
};

exports.findById = async (id) => {
    const [rows] = await pool.query('SELECT * FROM restaurants WHERE id = ?', [id]);
    return rows[0];
};
