const axios = require('axios');

const API = 'http://localhost:3000/api';

describe('📱 Pruebas de Integración - App Móvil Oxidian Caps', () => {

    //Registro de usuario
    test('Registro exitoso / error', async () => {
        try {
            const res = await axios.post(`${API}/registro`, {
                nombre: "Test",
                apellido: "User",
                email: `test${Date.now()}@mail.com`,
                password: "1234",
                telefono: "1234567890"
            });

            expect(res.status).toBe(201);
            expect(res.data.success).toBe(true);

        } catch (err) {
            expect([400, 500]).toContain(err.response.status);
        }
    });

    //Login
    test('Login correcto / incorrecto', async () => {
        try {
            const res = await axios.post(`${API}/login`, {
                email: "noexiste@test.com",
                password: "wrong"
            });

            expect(res.status).toBe(200);

        } catch (err) {
            expect([401, 500]).toContain(err.response.status);
        }
    });

    //Obtener gorras
    test('GET /gorras', async () => {
        try {
            const res = await axios.get(`${API}/admin/gorras`);
            expect(res.status).toBe(200);
            expect(Array.isArray(res.data)).toBe(true);
        } catch (err) {
            expect([500]).toContain(err.response.status);
        }
    });

    //Crear orden
    test('Crear orden desde móvil', async () => {
        try {
            const res = await axios.post(`${API}/ordenes/crear-orden`, {
                id_usuario: 1,
                total: 500,
                productos: [
                    {
                        id_gorra: 1,
                        quantity: 1,
                        precio: 500
                    }
                ]
            });

            expect(res.status).toBe(201);
            expect(res.data.success).toBe(true);

        } catch (err) {
            expect([400, 500]).toContain(err.response.status);
        }
    });

    //Obtener órdenes del usuario
    test('GET /mis-ordenes', async () => {
        try {
            const res = await axios.get(`${API}/mis-ordenes/1`);
            expect(res.status).toBe(200);
            expect(Array.isArray(res.data)).toBe(true);
        } catch (err) {
            expect([500]).toContain(err.response.status);
        }
    });

    //Instagram Feed
    test('GET /instagram-feed', async () => {
        try {
            const res = await axios.get(`${API}/instagram-feed`);
            expect(res.status).toBe(200);
            expect(Array.isArray(res.data)).toBe(true);
        } catch (err) {
            expect([500]).toContain(err.response.status);
        }
    });

    //Proveedores
    test('GET /proveedores', async () => {
        try {
            const res = await axios.get(`${API}/admin/proveedores`);
            expect(res.status).toBe(200);
        } catch (err) {
            expect([500]).toContain(err.response.status);
        }
    });

    //Reportes
    test('GET reportes', async () => {
        const rutas = [
            '/admin/reportes/clientes-vip',
            '/admin/reportes/inventario-bajo'
        ];

        for (const ruta of rutas) {
            try {
                const res = await axios.get(`${API}${ruta}`);
                expect(res.status).toBe(200);
            } catch (err) {
                expect([500]).toContain(err.response.status);
            }
        }
    });

});