import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, ScrollView } from 'react-native';
import { getItemById, updateItem, deleteItem } from '../data/itemsDB';

export default function EditItemScreen({ route, navigation }) {
  const { id } = route.params || {};
  const [item, setItem] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUri, setImageUri] = useState('');
  const { category, user } = route.params || {};

  useEffect(() => {
    const it = getItemById(id);
    if (!it) {
      Alert.alert('Error', 'Item no encontrado', [{ text: 'OK', onPress: () => navigation.goBack() }]);
      return;
    }
    setItem(it);
    setTitle(it.title);
    setDescription(it.description);
    setPrice(it.price);
    setImageUri(it.imageUri);
  }, [id]);

  const handleSave = () => {
    if (!title) {
      Alert.alert('Error', 'El título es obligatorio');
      return;
    }
    updateItem(id, { title, description, price, imageUri, categoryId: category?.id || item?.categoryId || null });
    Alert.alert('Guardado', 'Item actualizado', [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

  const handleDelete = () => {
    Alert.alert('Confirmar', '¿Eliminar este item?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => {
        deleteItem(id);
        navigation.goBack();
      } }
    ]);
  };

  if (!item) return null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Título</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />

      <Text style={styles.label}>Descripción</Text>
      <TextInput style={styles.input} value={description} onChangeText={setDescription} multiline />

      <Text style={styles.label}>Precio</Text>
      <TextInput style={styles.input} value={price} onChangeText={setPrice} keyboardType="numeric" />

      <Text style={styles.label}>Imagen (URL)</Text>
      <TextInput style={styles.input} value={imageUri} onChangeText={setImageUri} />

      <Pressable style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveText}>Guardar cambios</Text>
      </Pressable>

      <Pressable style={styles.deleteBtn} onPress={handleDelete}>
        <Text style={styles.deleteText}>Eliminar item</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: 'white' },
  label: { fontWeight: '700', marginTop: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginTop: 6 },
  saveBtn: { backgroundColor: '#3498db', marginTop: 20, padding: 12, alignItems: 'center', borderRadius: 6 },
  saveText: { color: 'white', fontWeight: '700' },
  deleteBtn: { backgroundColor: '#e74c3c', marginTop: 12, padding: 12, alignItems: 'center', borderRadius: 6 },
  deleteText: { color: 'white', fontWeight: '700' },
});
