import { StyleSheet, View, Text, ScrollView, Image, TouchableOpacity, Dimensions, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2; // Dos tarjetas por fila, con margen de 20 a cada lado y 20 entre ellas

// Datos de ejemplo para las categorías
const CATEGORIES_DATA = [
    { id: '1', name: 'Promociones', imageUri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7QGVZd5z5eT3aPDxxaBtqtm2V1tP43ZWLexCBKwJAfXcFyfYw' },
    { id: '2', name: 'Pollo Apanado', imageUri: 'https://dynl.mktgcdn.com/p/ZVXXWI70rCbHDi0kgdcqQjJDBdJxCJT-emwFjjDrHd0/196x196.png' },
    { id: '3', name: 'Pollo BBQ', imageUri: 'https://rapiexpress.online/wp-content/uploads/2021/09/Pollo-Pollo-BBQ.png' },
    { id: '4', name: 'Combos', imageUri: 'https://rapiexpress.online/wp-content/uploads/2021/09/Combos-Frisby-Clasico1.png' },
    { id: '5', name: 'Hamburguesas', imageUri: 'https://cdn-3.expansion.mx/dims4/default/c9a0bc4/2147483647/resize/1280x/quality/90/?url=https://cdn-3.expansion.mx/c2/c28cf030b9a1758eed68c32d948e3988/hamburguesa.jpg' },
    { id: '6', name: 'Ensaladas y Beb', imageUri: 'https://rapiexpress.online/wp-content/uploads/2023/05/FrisnackBio.webp' },
    { id: '7', name: 'Acompañamientos', imageUri: 'https://images.rappi.com/restaurants_background/frisby-1660333191115.jpg' },
    { id: '8', name: 'Bebidas', imageUri: 'https://rapiexpress.online/wp-content/uploads/2021/10/Bebidas-Batidos-Leche.png' },
];

// Componente Tarjeta de Categoría
const CategoryCard = ({ category, onPress, isAdmin }) => (
    <TouchableOpacity style={cardStyles.card} onPress={() => onPress && onPress(category)}>
        <Image 
            source={{ uri: category.imageUri }} 
            style={cardStyles.image}
        />
        <Text style={cardStyles.name}>{category.name}</Text>
        {isAdmin ? (
          <Text style={cardStyles.editButton}>ADMIN</Text>
        ) : null}
    </TouchableOpacity>
);

const cardStyles = StyleSheet.create({
    card: {
        width: CARD_WIDTH,
        height: CARD_WIDTH + 30, // Un poco más de alto para el texto
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        marginBottom: 20,
        marginHorizontal: 10, // Mitad del espacio entre tarjetas
        alignItems: 'center',
        justifyContent: 'flex-start',
        overflow: 'hidden',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '70%',
        resizeMode: 'cover',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    name: {
        fontSize: 14,
        fontWeight: '600',
        marginTop: 5,
        textAlign: 'center',
        color: '#555',
    },
    editButton: {
        position: 'absolute',
        bottom: 5,
        left: 5,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        paddingHorizontal: 5,
        borderRadius: 3,
        fontSize: 10,
        color: '#3498db',
        fontWeight: 'bold',
    }
}); 

const PrivateScreen =({route }) =>{
    const navigation=useNavigation();
    // El usuario se obtiene de los parámetros de la ruta
    const{user}=route.params; 

    const handleLogout = () => {
        // Limpiamos la pila de navegación para que no se pueda volver atrás
        navigation.popToTop(); 
        navigation.navigate('Login');
    };

    return (
        <ScrollView style={styles.outerContainer} contentContainerStyle={styles.container}>
            
            {/* Header / Barra de Navegación Simple */}
            <View style={styles.header}>
                <Image 
                    source={{ uri: 'https://scontent.fbga1-4.fna.fbcdn.net/v/t39.30808-6/486570156_1076863167800856_125430140909733521_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=x0x5yXUOwsAQ7kNvwEAlaf9&_nc_oc=AdnUdVYIVw5AmBxKP85rAK5-cBUhuKz3YBh8ffEdZ2K3mYdyPd-_5faXKe1xLQLA_JA&_nc_zt=23&_nc_ht=scontent.fbga1-4.fna&_nc_gid=JFrCqQMnEDalelGi6rHjaA&oh=00_AfkIodsrQ0v_GvC-PZ1DzXTjknCn0avO-SmUDYX-EuhJOQ&oe=693E0A13' }} // Icono de Pollo 
                    style={styles.headerIcon}
                />
                <Text style={styles.sectionTitle}>CATEGORIAS</Text>
                
                {/* Botón de Cerrar Sesión (Simulando el engranaje) */}
                <TouchableOpacity onPress={handleLogout} style={styles.settingsButton}>
                    {/* Simulando un ícono de engranaje o salida */}
                    <Text style={{fontSize: 20}}>⚙️</Text> 
                </TouchableOpacity>
                                {/* Botón para ir a la gestión CRUD de items (solo visible para admins) */}
                                {user && user.isAdmin ? (
                                    <Pressable onPress={() => navigation.navigate('ItemsList',{user})} style={styles.itemsButton}>
                                            <Text style={{color:'#2ecc71', fontWeight:'700'}}>Gestionar Items</Text>
                                    </Pressable>
                                ) : null}
            </View>

            {/* Listado de tarjetas de categorías */}
            <View style={styles.categoriesGrid}>
                {CATEGORIES_DATA.map(category => (
                    <CategoryCard key={category.id} category={category} onPress={(cat) => navigation.navigate('ItemsList',{user, category:cat})} isAdmin={user?.isAdmin} />
                ))}
            </View>

            {/* Mensaje de usuario logueado */}
            <Text style={styles.footerText}>
                Sesión iniciada como: {user.nombre} ({user.correo})
            </Text>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    outerContainer: {
        flex: 1,
        backgroundColor: 'white', // Fondo blanco para la vista de categorías
    },
    container: {
        padding: 20,
        paddingBottom: 50,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 10,
    },
    headerIcon: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
        marginRight: 10,
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        flex: 1, // Ocupa el espacio restante
    },
    settingsButton: {
        padding: 5,
    },
    itemsButton: {
        paddingHorizontal: 8,
        paddingVertical: 6,
        marginLeft: 8,
    },
    categoriesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginHorizontal: -10, // Compensa el margin horizontal de las tarjetas
    },
    footerText: {
        marginTop: 30,
        fontSize: 12,
        color: '#7f8c8d',
        textAlign: 'center',
    },
});
export default PrivateScreen;