const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();
const jwt = require('jsonwebtoken');
const axios = require('axios');

const SECRET_KEY = "oxidian_pro_secret_2026";
const app = express();

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: "BD_OXIDIAN_CAPS",
    password: process.env.DB_PASSWORD,
    port: 5433,
});

pool.connect((err) => {
    if (err) console.error(' Error de conexión a Postgres:', err.stack);
    else console.log(" Base de Datos conectada exitosamente en puerto 5433");
});

app.use((req, res, next) => {
    console.log(` [${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
});



app.post('/api/ordenes/crear-orden', async (req, res) => {
    const { id_usuario, total, productos } = req.body;
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        const folio = `OX-${Date.now().toString().slice(-6)}`;
        const ordenQuery = `
            INSERT INTO ordenes (id_usuario, folio, total, estado) 
            VALUES ($1, $2, $3, 'pendiente') RETURNING id_orden`;
        const ordenResult = await client.query(ordenQuery, [id_usuario, folio, total]);
        const id_orden = ordenResult.rows[0].id_orden;

        for (const prod of productos) {
            await client.query(
                `INSERT INTO detalles_orden (id_orden, id_gorra, cantidad, precio_unitario) 
                 VALUES ($1, $2, $3, $4)`,
                [id_orden, prod.id_gorra, prod.quantity, prod.precio]
            );
            await client.query(
                `UPDATE gorras SET stock = stock - $1 WHERE id_gorra = $2`,
                [prod.quantity, prod.id_gorra]
            );
        }
        await client.query('COMMIT');
        console.log(`✅ Orden creada exitosamente: ${folio}`);
        res.status(201).json({ success: true, message: 'Orden registrada', folio });
    } catch (err) {
        await client.query('ROLLBACK');
        console.error("❌ Error al crear orden:", err.message);
        res.status(500).json({ success: false, error: err.message });
    } finally {
        client.release();
    }
});

app.get('/api/admin/ordenes', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT o.*, u.nombre as cliente_nombre 
            FROM ordenes o 
            JOIN usuarios u ON o.id_usuario = u.id_usuario 
            ORDER BY o.fecha_pedido DESC
        `);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/mis-ordenes/:id_usuario', async (req, res) => {
    try {
        const { id_usuario } = req.params;
        const result = await pool.query(
            `SELECT * FROM ordenes WHERE id_usuario = $1 ORDER BY fecha_pedido DESC`,
            [id_usuario]
        );
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/instagram-feed', async (req, res) => {
    const IG_ID = "17841480746268363";
    const IG_TOKEN = "EAAWgwhpXXP8BRMSavKeFKTZBCFAEZC2LXuVETgkGasPW9YvcyOnUDE8TY7Wa1xPFZCVBGQLNXb9jnJS01MGnr3NoFM52mEJYh6ZAGO6uphbPQs5Gtk3fyxylnKZBkxgw5e3Ng5GG1JVXKklwaWGAUoqSgtgirlaNAivFzFC0SCslWla2bFdkdsWK9O3t64ZBAXLPG71uu5buLmcBFRbYLXmT7od0Le6V79psUNHCbxEN5ZBopSeI0YLY5zrBxIymelQsE0hm0ZADHGmvuCX3";
    try {
        const response = await axios.get(`https://graph.facebook.com/v19.0/${IG_ID}/media`, {
            params: { fields: 'media_url,permalink,caption,media_type,timestamp', access_token: IG_TOKEN }
        });
        const photos = response.data.data.filter(item => item.media_type !== 'VIDEO').slice(0, 6);
        res.json(photos);
    } catch (err) {
        console.error("Error IG API:", err.message);
        res.status(500).json({ error: "No se pudo obtener el feed de Instagram" });
    }
});

app.get('/api/admin/gorras', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM gorras ORDER BY id_gorra DESC');
        res.json(result.rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/admin/gorras', async (req, res) => {
    const { nombre, descripcion, precio, stock, id_marca, id_categoria, imagen_url } = req.body;
    try {
        const result = await pool.query(
            `INSERT INTO gorras (nombre, descripcion, precio, stock, id_marca, id_categoria, imagen_url) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [nombre, descripcion, precio, stock, id_marca, id_categoria, imagen_url]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/admin/gorras/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM gorras WHERE id_gorra = $1', [req.params.id]);
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/admin/proveedores', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM proveedores WHERE activo = TRUE ORDER BY id_proveedor DESC');
        res.json(result.rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/admin/proveedores', async (req, res) => {
    const { nombre_empresa, rfc, nombre_contacto, telefono, calle, numero, colonia, ciudad, estado, cp } = req.body;
    try {
        const query = `
            INSERT INTO proveedores 
            (nombre_empresa, rfc, nombre_contacto, telefono, calle, numero, colonia, ciudad, estado, cp) 
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *`;
        const values = [nombre_empresa, rfc, nombre_contacto, telefono, calle, numero, colonia, ciudad, estado, Number(cp)];
        const result = await pool.query(query, values);
        console.log("🚚 Proveedor guardado:", nombre_empresa);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(" Error en DB:", err.message);
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/admin/proveedores/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM proveedores WHERE id_proveedor = $1', [req.params.id]);
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/admin/usuarios', async (req, res) => {
    try {
        const result = await pool.query('SELECT id_usuario, nombre, email, rol, activo FROM usuarios ORDER BY id_usuario DESC');
        res.json(result.rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/registro', async (req, res) => {
    console.log("Cuerpo recibido:", req.body);
    const nombre = req.body.nombre;
    const appaterno = req.body.apellido || req.body.appaterno;
    const apmaterno = req.body.apmaterno || '';
    const email = req.body.email;
    const password = req.body.password;
    const telefono = req.body.telefono;

    if (!nombre || !appaterno || !email || !password) {
        return res.status(400).json({ success: false, error: "Faltan campos obligatorios" });
    }

    try {
        const query = `
            INSERT INTO usuarios (nombre, appaterno, apmaterno, email, password, telefono, rol, activo) 
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
            RETURNING id_usuario, nombre, email`;
        const values = [nombre, appaterno, apmaterno, email, password, telefono, 'cliente', true];
        const result = await pool.query(query, values);
        res.status(201).json({ success: true, user: result.rows[0] });
    } catch (err) {
        console.error("❌ Error en Postgres:", err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const result = await pool.query('SELECT id_usuario, nombre, email, rol FROM usuarios WHERE email = $1 AND password = $2', [email, password]);
        if (result.rows.length > 0) {
            const user = result.rows[0];
            const token = jwt.sign({ id: user.id_usuario, rol: user.rol }, SECRET_KEY, { expiresIn: '4h' });
            res.json({ success: true, token, user });
        } else {
            res.status(401).json({ success: false, message: 'Credenciales inválidas' });
        }
    } catch (err) { res.status(500).json({ success: false }); }
});

app.get('/api/admin/reportes/clientes-vip', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM vista_reporte_clientes_vip');
        res.json(result.rows);
    } catch (err) {
        console.error("❌ Error en Reporte Clientes:", err.message);
        res.status(500).json({ error: err.message });
    }
});


app.get('/api/admin/reportes/inventario-bajo', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM vista_reporte_inventario_bajo');
        res.json(result.rows);
    } catch (err) {
        console.error("❌ Error en Reporte Inventario:", err.message);
        res.status(500).json({ error: err.message });
    }
});

if (require.main === module) {
    app.listen(3000, '0.0.0.0', () => {
        console.log(`🚀 Servidor Oxidian Caps en puerto 3000`);
    });
}
module.exports = app;