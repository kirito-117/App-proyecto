// App.js
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importamos las pantallas
import RegisterScreen from './src/screens/RegisterScreen';
import LoginScreen from './src/screens/LoginScreen';
import PrivateScreen from './src/screens/PrivateScreen';
import ListItemsScreen from './src/screens/ListItemsScreen';
import CreateItemScreen from './src/screens/CreateItemScreen';
import EditItemScreen from './src/screens/EditItemScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer> { /* Nos permite manejar las rutas */}
      <StatusBar style="auto" />
      <Stack.Navigator initialRouteName="Register">

        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          // La pantalla de Registro es el paso inicial
          options={{ headerShown: false }} 
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          // La pantalla de Login es el paso dos
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Private"
          component={PrivateScreen}
          
          options={{ title:'Mi Cuenta', headerShown: true }}
        />
        <Stack.Screen
          name="ItemsList"
          component={ListItemsScreen}
          options={{ title: 'Gestión de Items', headerShown: true }}
        />
        <Stack.Screen
          name="CreateItem"
          component={CreateItemScreen}
          options={{ title: 'Crear Item', headerShown: true }}
        />
        <Stack.Screen
          name="EditItem"
          component={EditItemScreen}
          options={{ title: 'Editar Item', headerShown: true }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}