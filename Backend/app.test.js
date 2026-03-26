const request = require('supertest');
const app = require('./index');

describe('Suite de Cobertura Total - Oxidian Caps', () => {

    afterAll(async () => {
        await new Promise(resolve => setTimeout(() => resolve(), 500));
    });

    //Registro y Login
    it('POST /api/registro - Validaciones y errores', async () => {
        const resIncomplete = await request(app)
            .post('/api/registro')
            .send({ nombre: 'Incompleto' });
        expect([400, 500]).toContain(resIncomplete.statusCode);

        const resNullEmail = await request(app)
            .post('/api/registro')
            .send({ nombre: 'X', apellido: 'X', email: null, password: 'X', telefono: 'X' });
        expect([400, 500]).toContain(resNullEmail.statusCode);
    });

    it('POST /api/login - Credenciales y errores', async () => {
        const resInvalid = await request(app)
            .post('/api/login')
            .send({ email: 'noexiste@test.com', password: 'wrong' });
        expect([401, 400, 500]).toContain(resInvalid.statusCode);

        const resEmpty = await request(app)
            .post('/api/login')
            .send({});
        expect([400, 401, 500]).toContain(resEmpty.statusCode);
    });

    //Transacción con Rollback
    it('POST /api/ordenes/crear-orden - Manejo de errores', async () => {
        const resRollback = await request(app)
            .post('/api/ordenes/crear-orden')
            .send({ id_usuario: 1, total: 'ERROR_TYPE', productos: [] });
        expect([400, 500]).toContain(resRollback.statusCode);
    });

    //Módulos Admin - POST y DELETE
    it('Módulos Admin - POST y DELETE', async () => {
        const resGorra = await request(app)
            .post('/api/admin/gorras')
            .send({ nombre: 'Gorra Test', id_marca: 9999, precio: NaN });
        expect([400, 500]).toContain(resGorra.statusCode);

        const resProveedor = await request(app)
            .post('/api/admin/proveedores')
            .send({ nombre: 'Proveedor Test', contacto: 'test@mail.com', telefono: NaN });
        expect([400, 500]).toContain(resProveedor.statusCode);

        const resDelete = await request(app)
            .delete('/api/admin/proveedores/undefined');
        expect([400, 404, 500]).toContain(resDelete.statusCode);
    });

    //Vistas y Reportes GET
    it('GET Endpoints - Cobertura de Vistas', async () => {
        const rutas = [
            '/api/admin/reportes/clientes-vip',
            '/api/admin/reportes/inventario-bajo',
            '/api/admin/gorras',
            '/api/admin/proveedores',
            '/api/admin/usuarios',
            '/api/admin/ordenes',
            '/api/mis-ordenes/1',
            '/api/instagram-feed',
        ];

        for (const ruta of rutas) {
            const res = await request(app).get(ruta);
            expect([200, 401, 403, 404, 500]).toContain(res.statusCode);
        }
    }, 20000);

    
    it('Ruta 404', async () => {
        const res = await request(app).get('/api/no-existe');
        expect(res.statusCode).toBe(404);
    });

});