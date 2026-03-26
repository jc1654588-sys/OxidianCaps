import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { OxidianTheme } from '../../constants/theme';
import { useCart } from '../../context/CartContext'; 

export default function DetailScreen() {
    const item = useLocalSearchParams();
    const router = useRouter();
    const { addToCart } = useCart(); 

    
    const stockDisponible = parseInt(item.stock as string) || 0;
    const [cantidad, setCantidad] = useState(1);

    
    const sumar = () => {
        if (cantidad < stockDisponible) {
            setCantidad(prev => prev + 1);
        } else {
            Alert.alert("Límite de Stock", `Solo tenemos ${stockDisponible} unidades disponibles.`);
        }
    };
    
    const restar = () => setCantidad(prev => (prev > 1 ? prev - 1 : 1));

    const handleAddToCart = () => {
        if (stockDisponible <= 0) return;

        const productoSeguro = {
            id_gorra: item.id || item.id_gorra, 
            nombre: item.nombre,
            precio: parseFloat(item.precio as string),
            imagen_url: item.imagen_url,
            descripcion: item.descripcion
        };

        addToCart(productoSeguro, cantidad);

        Alert.alert(
            "¡Añadido!",
            `Has agregado ${cantidad} ${item.nombre} al carrito.`,
            [
                { text: "Seguir explorando", style: "cancel" },
                { 
                  text: "Ir al Carrito", 
                  onPress: () => router.push('/(tabs)/cart') 
                }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={30} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Detalles</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: item.imagen_url as string }}
                        style={styles.capImage}
                        resizeMode="contain"
                    />
                </View>

                <View style={styles.detailsContainer}>
                    <View style={styles.row}>
                        <Text style={styles.brand}>OXIDIAN EXCLUSIVE</Text>
                        
                        <View style={[styles.stockBadge, { backgroundColor: stockDisponible > 0 ? '#2ECC71' : '#E74C3C' }]}>
                            <Text style={styles.stockText}>
                                {stockDisponible > 0 ? `${stockDisponible} EN STOCK` : 'AGOTADO'}
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.name}>{item.nombre}</Text>
                    <Text style={styles.price}>${item.precio} MXN</Text>

                    <View style={styles.divider} />

                    <Text style={styles.sectionTitle}>Descripción</Text>
                    <Text style={styles.description}>
                        {item.descripcion || "Sin descripción disponible..."}
                    </Text>

                    <View style={styles.quantityContainer}>
                        <Text style={styles.sectionTitle}>Cantidad</Text>
                        <View style={styles.stepper}>
                            <TouchableOpacity style={styles.stepBtn} onPress={restar}>
                                <Text style={styles.stepText}>-</Text>
                            </TouchableOpacity>

                            <Text style={styles.quantityText}>{cantidad}</Text>

                            <TouchableOpacity style={styles.stepBtn} onPress={sumar}>
                                <Text style={styles.stepText}>+</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                   
                    <TouchableOpacity 
                        style={[styles.buyButton, stockDisponible <= 0 && styles.disabledButton]} 
                        activeOpacity={0.8}
                        onPress={handleAddToCart}
                        disabled={stockDisponible <= 0}
                    >
                        <Text style={[styles.buyButtonText, stockDisponible <= 0 && { color: '#888' }]}>
                            {stockDisponible > 0 ? 'AÑADIR AL CARRITO' : 'PRODUCTO AGOTADO'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingVertical: 10 },
    backButton: { padding: 5 },
    headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
    imageContainer: { width: '100%', height: 300, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center' },
    capImage: { width: '80%', height: '80%' },
    detailsContainer: { padding: 25 },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
    brand: { color: OxidianTheme.colors.primary, fontWeight: 'bold', fontSize: 14, letterSpacing: 2 },
    stockBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5 },
    stockText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
    name: { color: '#FFF', fontSize: 26, fontWeight: 'bold' },
    price: { color: '#FFF', fontSize: 22, marginTop: 10 },
    divider: { height: 1, backgroundColor: '#333', marginVertical: 20 },
    sectionTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
    description: { color: '#AAA', fontSize: 15, lineHeight: 22, marginBottom: 20 },
    quantityContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
    stepper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1E1E', borderRadius: 8, padding: 5 },
    stepBtn: { paddingHorizontal: 15, paddingVertical: 5 },
    stepText: { color: OxidianTheme.colors.primary, fontSize: 20, fontWeight: 'bold' },
    quantityText: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginHorizontal: 10 },
    buyButton: { backgroundColor: OxidianTheme.colors.primary, paddingVertical: 18, borderRadius: 12, alignItems: 'center' },
    disabledButton: { backgroundColor: '#222' },
    buyButtonText: { color: '#000', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
});