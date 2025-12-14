// src/screens/RegisterScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  Pressable,
  Image,
    Switch,
} from 'react-native';
import { saveUser } from '../data/usersDB'; 

export default function RegisterScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  // Estado para la confirmación de contraseña (no incluido en la lógica, pero útil para la UI)
  const [confirmPassword, setConfirmPassword] = useState(''); 
    const [isAdmin, setIsAdmin] = useState(false);

  const handleRegister = () => {
    if (!nombre || !correo || !password || !confirmPassword) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }
    
    // Validar que las contraseñas coincidan
    if (password !== confirmPassword) {
        Alert.alert('Error', 'Las contraseñas no coinciden');
        return;
    }

    // Guardar usuario (incluye rol admin si está marcado)
    const ok = saveUser(nombre, correo, password, isAdmin);

    if (!ok) {
      Alert.alert('Error', 'Ya existe un usuario con ese correo');
      return;
    }

    Alert.alert('Registro exitoso', 'Ahora puedes iniciar sesión', [
      {
        text: 'Ir a Login',
        onPress: () => navigation.navigate('Login'),
      },
    ]);
  };

  return (
    <View style={styles.outerContainer}>
        {/* Sección de Logo */}
        <View style={styles.logoContainer}>
             {/* Simulación del Logo de RICOU */}
            <Image 
                source={{ uri: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSJGsN_sBLR5KprnT_QMO12IOGbliDAt5cTwg-2JcJITTsTPq3L' }} // URL de imagen placeholder
                style={styles.logo} 
            />
            <Text style={styles.logoText}>RICOU</Text>
        </View>

        {/* Sección del Formulario */}
        <View style={styles.container}>
            <Text style={styles.adminText}>Crear Cuenta</Text>
            
            {/* Campo Correo */}
            <TextInput
                style={styles.input}
                placeholder="Ingrese su correo"
                keyboardType="email-address"
                autoCapitalize="none"
                value={correo}
                onChangeText={setCorreo}
            />
            {/* Campo Nombre (Añadido para completar la lógica) */}
            <TextInput
                style={styles.input}
                placeholder="Ingrese su nombre"
                value={nombre}
                onChangeText={setNombre}
            />

            {/* Campo Crear Contraseña */}
            <TextInput
                style={styles.input}
                placeholder="Crear Contraseña"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            {/* Campo Confirmar Contraseña */}
            <TextInput
                style={styles.input}
                placeholder="Confirmar Contraseña"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
            />
            
            {/* Botón de Google (Simulado) */}
            <Pressable style={styles.googleButton}>
                <Text style={styles.googleText}>G Google</Text>
            </Pressable>

            {/* Opción para marcar como admin (solo para pruebas) */}
            <View style={{flexDirection:'row', alignItems:'center', marginBottom:12}}>
                <Text style={{marginRight:8}}>Registrar como Admin</Text>
                <Switch value={isAdmin} onValueChange={setIsAdmin} />
            </View>

            {/* Botón Registrarme */}
            <Pressable style={styles.button} onPress={handleRegister}>
                <Text style={styles.buttonText}>Registrarte</Text>
            </Pressable>

            {/* Enlace para ir a Iniciar Sesión */}
            <Pressable style={styles.registerButton} onPress={() => navigation.navigate('Login')}>
                <Text style={styles.registerText}>Iniciar Sesión</Text>
            </Pressable>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
    outerContainer: {
        flex: 1,
        backgroundColor: 'white', // Fondo blanco para la parte del formulario
        paddingHorizontal: 30,
        alignItems: 'center',
    },
    logoContainer: {
        marginTop: 50,
        alignItems: 'center',
        marginBottom: 30,
    },
    logo: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
    },
    logoText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#3498db', // Color azul simulado
    },
    container: {
        width: '100%',
        maxWidth: 300,
        alignItems: 'center',
    },
    adminText: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 30,
        color: '#000',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        width: '100%',
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 5,
        marginBottom: 15,
        fontSize: 16,
    },
    googleButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        paddingVertical: 12,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: '#ccc',
        marginBottom: 20,
    },
    googleText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#555',
    },
    button: {
        backgroundColor: 'white', // Se simula el color del botón
        width: '100%',
        paddingVertical: 15,
        borderRadius: 50, // Botón ovalado
        alignItems: 'center',
        marginBottom: 15,
        borderWidth: 1, // Borde para simular la forma
        borderColor: '#2ecc71',
        backgroundColor: '#2ecc71',
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    registerButton: {
        backgroundColor: 'white',
        width: '100%',
        paddingVertical: 15,
        borderRadius: 50,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#2ecc71',
        // El color es diferente para el botón de registro/login
    },
    registerText: {
        color: '#2ecc71',
        fontSize: 18,
        fontWeight: 'bold',
    }
});