import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, Alert, Image } from 'react-native';
import { getItems, deleteItem } from '../data/itemsDB';

export default function ListItemsScreen({ navigation, route }) {
  const [items, setItems] = useState([]);
  const { category, user } = route.params || {};

  const load = () => setItems(getItems(category?.id || null));

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      load();
    });
    load();
    return unsubscribe;
  }, [navigation, category]);

  const handleDelete = (id) => {
    Alert.alert('Confirmar', '¿Eliminar este elemento?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => {
        deleteItem(id);
        load();
      } }
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {item.imageUri ? (
        <Image source={{ uri: item.imageUri }} style={styles.thumb} />
      ) : null}
      <View style={styles.info}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.desc}>{item.description}</Text>
        <Text style={styles.price}>{item.price}</Text>
        {user && user.isAdmin ? (
          <View style={styles.row}>
            <Pressable style={styles.btn} onPress={() => navigation.navigate('EditItem', { id: item.id, category, user })}>
              <Text style={styles.btnText}>Editar</Text>
            </Pressable>
            <Pressable style={[styles.btn, styles.deleteBtn]} onPress={() => handleDelete(item.id)}>
              <Text style={styles.btnText}>Eliminar</Text>
            </Pressable>
          </View>
        ) : null}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>{category?.name || 'Items'}</Text>
        {user && user.isAdmin ? (
          <Pressable style={styles.addButton} onPress={() => navigation.navigate('CreateItem', { category, user })}>
            <Text style={styles.addText}>Crear</Text>
          </Pressable>
        ) : null}
      </View>

      <FlatList
        data={items}
        keyExtractor={i => i.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>No hay items todavía</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: 'white' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  header: { fontSize: 22, fontWeight: 'bold' },
  addButton: { backgroundColor: '#2ecc71', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 6 },
  addText: { color: 'white', fontWeight: 'bold' },
  card: { flexDirection: 'row', marginBottom: 12, backgroundColor: '#f7f7f7', borderRadius: 8, overflow: 'hidden' },
  thumb: { width: 90, height: 90, resizeMode: 'cover' },
  info: { flex: 1, padding: 8 },
  title: { fontSize: 16, fontWeight: '700' },
  desc: { color: '#666', marginTop: 4 },
  price: { marginTop: 6, fontWeight: '600' },
  row: { flexDirection: 'row', marginTop: 8 },
  btn: { backgroundColor: '#3498db', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6, marginRight: 8 },
  deleteBtn: { backgroundColor: '#e74c3c' },
  btnText: { color: 'white', fontWeight: '700' },
  empty: { textAlign: 'center', marginTop: 20, color: '#777' },
});
