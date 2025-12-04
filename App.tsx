
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './navegacao/types'; 


import Cadastro from './telas/cadastro'; 
import Perfil from './telas/Perfil';


const Stack = createNativeStackNavigator<RootStackParamList>();

const App: React.FC = () => {
  return (
    
    <NavigationContainer>
     
      <Stack.Navigator initialRouteName="Cadastro">
        
      
        <Stack.Screen 
          name="Cadastro" 
          component={Cadastro} 
          options={{ 
            title: 'Dados de perfil', 
            headerStyle: { backgroundColor: '#3498db' },
            headerTintColor: '#fff',
          }} 
        />
        
        
        <Stack.Screen 
          name="Perfil" 
          component={Perfil} 
          options={{ 
            title: 'Detalhes do Usuário',
            headerStyle: { backgroundColor: '#27ae60' },
            headerTintColor: '#fff',
          }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;