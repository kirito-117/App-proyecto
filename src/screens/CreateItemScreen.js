import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, ScrollView } from 'react-native';
import { createItem } from '../data/itemsDB';

export default function CreateItemScreen({ navigation, route }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUri, setImageUri] = useState('');
  const { category, user } = route.params || {};

  const handleSave = () => {
    if (!title) {
      Alert.alert('Error', 'El título es obligatorio');
      return;
    }

    createItem({ title, description, price, imageUri, categoryId: category?.id || null });
    Alert.alert('Guardado', 'Item creado correctamente', [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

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
        <Text style={styles.saveText}>Guardar</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: 'white' },
  label: { fontWeight: '700', marginTop: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginTop: 6 },
  saveBtn: { backgroundColor: '#2ecc71', marginTop: 20, padding: 12, alignItems: 'center', borderRadius: 6 },
  saveText: { color: 'white', fontWeight: '700' },
});
