// src/screens/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, Pressable, Image } from 'react-native';
import { validateUser, getUser } from '../data/usersDB'; 

export default function LoginScreen({ navigation }) {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
    const [roleLabel, setRoleLabel] = useState('Iniciar Sesión');

    React.useEffect(() => {
        const u = getUser(correo);
        if (!correo) {
            setRoleLabel('Iniciar Sesión');
        } else if (u) {
            setRoleLabel(u.isAdmin ? 'Admin' : 'Usuario');
        } else {
            setRoleLabel('Iniciar Sesión');
        }
    }, [correo]);

  const handleLogin = () => {
    if (!correo || !password) {
      Alert.alert('Error', 'Debes ingresar correo y contraseña');
      return;
    }

    const result = validateUser(correo, password);
    console.log(result)

    if (!result.ok) {
      if (result.reason === 'not_found') {
        Alert.alert('Error', 'No existe un usuario con ese correo');
      } else if (result.reason === 'wrong_password') {
        Alert.alert('Error', 'Contraseña incorrecta');
      }
      return;
    }
    
        // Navegación a la pantalla privada
        navigation.navigate('Private',{user:result.user}); 

        // Alerta de bienvenida
        Alert.alert(
            'Bienvenido',
            `Hola ${result.user.nombre}, has iniciado sesión correctamente`
        );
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
            <Text style={styles.adminText}>{roleLabel}</Text>
            
            {/* Campo Correo */}
            <TextInput
                style={styles.input}
                placeholder="Ingrese su correo"
                keyboardType="email-address"
                autoCapitalize="none"
                value={correo}
                onChangeText={setCorreo}
            />

            {/* Campo Contraseña */}
            <TextInput
                style={styles.input}
                placeholder="Contraseña"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            
            {/* Botón de Google (Simulado) */}
            <Pressable style={styles.googleButton}>
                <Text style={styles.googleText}>G Google</Text>
            </Pressable>

            {/* Botón Iniciar Sesión */}
            <Pressable style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Iniciar Sesion</Text>
            </Pressable>

            {/* Enlace para ir a Registrarse */}
            <Pressable style={styles.registerButton} onPress={() => navigation.navigate('Register')}>
                <Text style={styles.registerText}>Registrarte</Text>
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