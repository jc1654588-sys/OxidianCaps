export const API_URL = "http://192.168.1.10:3000";

export const ENDPOINTS = {
    crearOrden: `${API_URL}/api/ordenes/crear-orden`,
    misOrdenes: (id: number) => `${API_URL}/api/mis-ordenes/${id}`,
    login: `${API_URL}/api/login`,
    productos: `${API_URL}/api/admin/gorras`,
    registro: `${API_URL}/api/registro`,
    reporteInventario: `${API_URL}/api/reportes/inventario-bajo`,
    reporteVIP: `${API_URL}/api/reportes/clientes-vip`
};