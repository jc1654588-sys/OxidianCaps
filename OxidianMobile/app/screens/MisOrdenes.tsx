import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    SafeAreaView,
    TouchableOpacity
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { API_URL } from '../constants/config'; 

const MisOrdenes = () => {
    const router = useRouter();
    const [ordenes, setOrdenes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        obtenerHistorial();
    }, []);

    const obtenerHistorial = async () => {
        try {
            const userData = await AsyncStorage.getItem('user_session');
            const user = JSON.parse(userData || '{}');
            const userId = user.id_usuario || user.id;

            if (!userId) {
                console.error("No se encontró ID de usuario en la sesión");
                setLoading(false);
                return;
            }

            const response = await axios.get(`${API_URL}/api/mis-ordenes/${userId}`);
            setOrdenes(response.data);
        } catch (error) {
            console.error("Error al traer historial:", error);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }: any) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.folio}>Pedido: {item.folio}</Text>
                <View style={[styles.badge, { backgroundColor: item.estado === 'pendiente' ? '#f39c12' : '#27ae60' }]}>
                    <Text style={styles.badgeText}>{item.estado?.toUpperCase()}</Text>
                </View>
            </View>

            <View style={styles.cardBody}>
                <Text style={styles.date}>📅 {new Date(item.fecha_pedido).toLocaleDateString()}</Text>
                <Text style={styles.total}>${item.total} MXN</Text>
            </View>

            <TouchableOpacity
                style={styles.detailBtn}
                onPress={() => console.log("Ver detalle de:", item.id_orden)}
            >
                <Text style={styles.detailBtnText}>Ver detalles del pedido</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backArrow}>←</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Mis Pedidos 🧢</Text>
            </View>

            {loading ? (
                <ActivityIndicator size="large" color="#FFF" style={{ flex: 1 }} />
            ) : (
                <FlatList
                    data={ordenes}
                    keyExtractor={(item: any) => item.id_orden.toString()}
                    renderItem={renderItem}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>Aún no tienes compras registradas.</Text>
                        </View>
                    }
                />
            )}
        </SafeAreaView>
    );
};


const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212' },
    header: {
        padding: 20,
        backgroundColor: '#1a1a1a',
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#333'
    },
    backArrow: { color: '#FFF', fontSize: 24, marginRight: 15 },
    title: { fontSize: 22, fontWeight: 'bold', color: '#FFF' },
    listContent: { padding: 15 },
    card: {
        backgroundColor: '#1e1e1e',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#333'
    },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
    folio: { fontSize: 16, fontWeight: 'bold', color: '#FFF' },
    badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
    badgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
    cardBody: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
    date: { color: '#AAA', fontSize: 14 },
    total: { fontSize: 18, fontWeight: 'bold', color: '#FFF' },
    detailBtn: { borderTopWidth: 1, borderTopColor: '#333', paddingTop: 10, alignItems: 'center' },
    detailBtnText: { color: '#FFF', fontWeight: 'bold', opacity: 0.8 },
    emptyContainer: { alignItems: 'center', marginTop: 50 },
    emptyText: { color: '#666', fontSize: 16 }
});

export default MisOrdenes;