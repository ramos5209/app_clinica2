// App.js (Usando React Navigation como exemplo de estrutura profissional)
import React, { useState, useEffect } from 'react';
import {View, Text, StyleSheet, ActivityIndicator} from 'react-native'
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import axios from 'axios';

// Importa todos os componentes de tela
import Splash from './src/screens/Splash/Splash';
import MenuScreen from './src/screens/Menu/MenuScreen';
import Medico from './src/screens/Medico/Medico';
import Paciente from './src/screens/Paciente/Paciente';
import Consulta from './src/screens/Consulta/Consulta';
import CadastroEdicaoMedicoScreen from './src/screens/Medico/CadastroEdicaoMedicoScreen';

const Stack = createStackNavigator();

function App() {
  const [medicos, setMedicos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pacientes, setPacientes] = useState([]);
  const [consultas, setConsultas] = useState([]);
  // Estado para controlar a página atual
  const [pagina, setPagina] = useState(1); 
  // Estado para saber se acabaram os dados na API
  const [temMais, setTemMais] = useState(true);



  const buscarDados = async () => {
    // Evita chamadas duplicadas se já estiver carregando ou se não houver mais dados
    if (loading || !temMais) return;

    setLoading(true);

    try {
      // Simulando paginação com parâmetros _page e _limit
      const response = await fetch(
        `https://10.110.12.19:8080/medicos?_page=${pagina}&_limit=5`
      );
      const novosDados = await response.json();

      if (novosDados.length > 0) {
        // 2. O SEGREDO ESTÁ AQUI:
        // Usamos uma função dentro do setRegistros para pegar o estado anterior (prev)
        // e somar com os novos dados (...prev, ...novosDados)
    
        setMedicos(prevMedicos => [...prevMedicos, ...novosDados]);
        
        // Prepara a próxima página para a próxima chamada
        setPagina(prevPagina => prevPagina + 1);
      } else {
        // Se a API retornou vazio, não tem mais nada para carregar
        setTemMais(false);
      }

    } catch (error) {
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  };

useEffect(() => {
    buscarDados();
  }, []);

  // Função que passa os dados de 'medicos' para a tela 'Op1'
  const MedicoList = (props) => (
  
    <Medico {...props} medicos={medicos} />
  );
  
  
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        {/* A tela de Splash é a primeira, sem cabeçalho */}
        <Stack.Screen name="Splash" component={Splash} options={{ headerShown: false }} />
        {/* A tela Menu é o ponto de partida após o carregamento */}
        <Stack.Screen name="Menu" component={MenuScreen} options={{ title: 'Menu Principal' }} />
        
         
        <Stack.Screen name="Medicos" component={MedicoList} options={{ title: 'Médico(a)s' }} />
        <Stack.Screen name="Pacientes" component={Paciente} options={{ title: 'Pacientes' }} />
        <Stack.Screen name="Consultas" component={Consulta} options={{ title: 'Consultas' }} />
        {/*<Stack.Screen name="MedicoForm" component={CadastroEdicaoMedicoScreen} options={{ title: 'Gerenciar Médico' }} /> */}
        { /*Adicionei uma tela temporária para as ações do card */}
        <Stack.Screen name="EmConstrucao" component={() => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 24 }}>Em Construção!</Text>
            </View>
        )} options={{ title: 'Em Construção' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App; 