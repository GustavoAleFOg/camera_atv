
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Image, StyleSheet, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../navegacao/types';


type CadastroScreenNavigationProp = NavigationProp<RootStackParamList, 'Cadastro'>;

const Cadastro: React.FC = () => {
  const navigation = useNavigation<CadastroScreenNavigationProp>();
  

  // Aqui e armazenado o valor dos textinputs.
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [fotoUri, setFotoUri] = useState<string | null>(null);

  // pede a permissão para acessar a camera
  const handleTakePhoto = async () => {



    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    // verifica se o acesso foi da camera foi negado.
    if (status !== 'granted') {
      Alert.alert('Permissão negada', 'Precisamos de permissão para acessar a câmera!');
      return;
    }
   
    // abre a camera para capturar a foto
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: false,
    });


    // aqui caso o usuário cancelar o envio da foto alertar ele.
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setFotoUri(result.assets[0].uri);
    }
  };


   // verificação se todos os campos foram preenchidos para dar acesso a o perfil
  const handleVerPerfil = () => {
    if (!nome || !email || !fotoUri) {
      Alert.alert('Dados Incompletos', 'Preencha todos os campos para poder continuar e visualizar seu perfil.');
      return;
    }

    navigation.navigate('Perfil', { 
      nome, 
      email, 
      fotoUri 
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastre seu Perfil</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome Completo"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <Button 
        title="Tirar Foto" 
        onPress={handleTakePhoto} 
        color="#3498db"
      />

      {fotoUri ? (
        <Image 
          source={{ uri: fotoUri }} 
          style={styles.imagePreview} 
        />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderText}>Nenhuma foto capturada</Text>
        </View>
      )}
      
      <View style={styles.buttonSpacing}>
        <Button 
          title="Ver Perfil" 
          onPress={handleVerPerfil} 
          
          disabled={!nome || !email || !fotoUri}
          color="#27ae60"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ecf0f1',
    marginTop: 200,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2380ddff',
  },
  input: {
    height: 50,
    borderColor: '#bdc3c7',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  imagePreview: {
    width: '100%',
    height: 200,
    marginTop: 20,
    borderRadius: 10,
    marginBottom: 20,
    resizeMode: 'cover',
    borderWidth: 2,
    borderColor: '#3498db',
  },
  imagePlaceholder: {
    width: '100%',
    height: 200,
    marginTop: 20,
    borderRadius: 10,
    backgroundColor: '#dfe4ea',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#bdc3c7',
  },
  placeholderText: {
    color: '#7f8c8d',
    fontSize: 18,
  },
  buttonSpacing: {
    marginTop: 10,
  }
});

export default Cadastro;