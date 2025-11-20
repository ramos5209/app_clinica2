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
  
  // O Spring Boot começa a contar páginas do 0, mas vamos manter 0 no estado inicial
  const [pagina, setPagina] = useState(0); 
  const [temMais, setTemMais] = useState(true);

  const buscarDados = async () => {
    // Se estiver carregando ou se o backend disse que é a última página (temMais = false), para.
    if (loading || !temMais) return;

    setLoading(true);

    try {
      // CORREÇÃO 1: Use 'http' se não tiver certificado SSL configurado.
      // CORREÇÃO 2: Use parâmetros 'page' e 'size' do Spring Boot.
      const response = await fetch(
        `http://10.110.12.19:8080/medicos?page=${pagina}&size=10`
      );
      
      const data = await response.json();

      // CORREÇÃO 3: O array real está dentro de 'data.content'
      const novosDados = data.content; 

      if (novosDados && novosDados.length > 0) {
        setMedicos(prevMedicos => [...prevMedicos, ...novosDados]);
        
        // Prepara a próxima página
        setPagina(prevPagina => prevPagina + 1);
        
        // CORREÇÃO 4: O Spring Boot manda um booleano 'last' indicando se é a última página
        if (data.last === true) {
            setTemMais(false);
        }
      } else {
        setTemMais(false);
      }

    } catch (error) {
      console.error("Erro na busca:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    buscarDados();
  }, []);

  // Passamos a função buscarDados e o estado de loading para a tela
  const MedicoList = (props) => (
    <Medico 
      {...props} 
      medicos={medicos} 
      onLoadMore={buscarDados} // Passando a função para o filho
      loading={loading}        // Passando o loading para exibir spinner
    />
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