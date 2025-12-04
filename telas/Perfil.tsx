

import React from 'react';
import { View, Text, Image, StyleSheet, Button, SafeAreaView } from 'react-native';
import { useRoute, useNavigation, RouteProp, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';

// Acesso das rotas.
type PerfilScreenRouteProp = RouteProp<RootStackParamList, 'Perfil'>;
// navegação para voltar a tela
type PerfilScreenNavigationProp = NavigationProp<RootStackParamList, 'Perfil'>;


const Perfil: React.FC = () => {
  
  const route = useRoute<PerfilScreenRouteProp>();
  const navigation = useNavigation<PerfilScreenNavigationProp>();
  

  const { nome, email, fotoUri } = route.params; 

  // Volta a tela
  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Dados do Perfil</Text>


        <Image 
          source={{ uri: fotoUri }} 
          style={styles.profileImage} 
        />

  
        <View style={styles.infoContainer}>
          <Text style={styles.label}>Nome:</Text>
          <Text style={styles.value}>{nome}</Text>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.label}>E-mail:</Text>
          <Text style={styles.value}>{email}</Text>
        </View>


        <View style={styles.buttonSpacing}>
          <Button 
            title="Voltar" 
            onPress={handleGoBack} 
            color="#f39c12"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

// Estilos do perfil.

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#2c3e50',
    marginTop: 20,
  },
  profileImage: {
    width: 200,
    height: 200,
    borderRadius: 80,
    marginBottom: 30,
    borderWidth: 4,
    borderColor: '#2980b9',
    backgroundColor: '#fff',
  },
  infoContainer: {
    width: '90%',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#7f8c8d',
  },
  value: {
    fontSize: 18,
    marginTop: 5,
    color: '#34495e',
  },
  buttonSpacing: {
    marginTop: 30,
    width: '90%',
  }
});

export default Perfil;