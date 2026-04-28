import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Keyboard,
  TouchableWithoutFeedback
} from 'react-native';

// ALTERE ESTA URL PARA O IP DO SEU COMPUTADOR NA REDE
// Para executar no celular físico, use o IP da sua máquina
// Ex: 'http://192.168.1.100:5000/api/agendamentos'
const API_URL = 'http://localhost:5000/api/agendamentos';

export default function App() {
  // Estados para os campos do formulário
  const [nome, setNome] = useState('');
  const [data, setData] = useState('');
  const [horario, setHorario] = useState('');
  const [servico, setServico] = useState('');
  const [agendamentos, setAgendamentos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Carregar agendamentos ao abrir o app
  useEffect(() => {
    carregarAgendamentos();
  }, []);

  // Função para carregar todos os agendamentos
  const carregarAgendamentos = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      setAgendamentos(data);
    } catch (error) {
      console.error('Erro ao carregar:', error);
      Alert.alert('Erro', 'Não foi possível carregar os agendamentos. Verifique sua conexão.');
    } finally {
      setLoading(false);
    }
  };

  // Função para agendar um novo serviço
  const agendarServico = async () => {
    // Validação básica
    if (!nome.trim()) {
      Alert.alert('Atenção', 'Por favor, digite seu nome.');
      return;
    }
    if (!data.trim()) {
      Alert.alert('Atenção', 'Por favor, digite a data (YYYY-MM-DD).');
      return;
    }
    if (!horario.trim()) {
      Alert.alert('Atenção', 'Por favor, digite o horário (ex: 14:30).');
      return;
    }
    if (!servico.trim()) {
      Alert.alert('Atenção', 'Por favor, descreva o serviço desejado.');
      return;
    }

    try {
      setLoading(true);
      
      const novoAgendamento = {
        nomeCliente: nome,
        data: data,
        horario: horario,
        servico: servico
      };

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(novoAgendamento),
      });

      if (!response.ok) {
        throw new Error('Erro ao agendar');
      }

      // Limpar formulário
      setNome('');
      setData('');
      setHorario('');
      setServico('');
      
      // Recarregar lista
      await carregarAgendamentos();
      
      Alert.alert('Sucesso!', 'Agendamento realizado com sucesso!');
      
      // Fechar teclado
      Keyboard.dismiss();
      
    } catch (error) {
      console.error('Erro ao agendar:', error);
      Alert.alert('Erro', 'Não foi possível realizar o agendamento.');
    } finally {
      setLoading(false);
    }
  };

  // Função para atualizar a lista (pull to refresh)
  const onRefresh = async () => {
    setRefreshing(true);
    await carregarAgendamentos();
    setRefreshing(false);
  };

  // Item da lista de agendamentos
  const renderItem = ({ item }) => (
    <View style={styles.itemCard}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemNome}>{item.nomeCliente}</Text>
        <Text style={styles.itemHorario}>{item.horario}</Text>
      </View>
      <Text style={styles.itemData}>📅 {new Date(item.data).toLocaleDateString('pt-BR')}</Text>
      <Text style={styles.itemServico}>✂️ {item.servico}</Text>
    </View>
  );

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.title}>✂️ Barbearia do Mateus</Text>
        <Text style={styles.subtitle}>Agende seu horário</Text>

        {/* Formulário */}
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Seu nome"
            placeholderTextColor="#999"
            value={nome}
            onChangeText={setNome}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Data (YYYY-MM-DD) - Ex: 2026-04-30"
            placeholderTextColor="#999"
            value={data}
            onChangeText={setData}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Horário - Ex: 14:30"
            placeholderTextColor="#999"
            value={horario}
            onChangeText={setHorario}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Serviço - Ex: Corte de cabelo"
            placeholderTextColor="#999"
            value={servico}
            onChangeText={setServico}
          />
          
          <TouchableOpacity 
            style={styles.button} 
            onPress={agendarServico}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.buttonText}>Agendar</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Lista de agendamentos */}
        <Text style={styles.listaTitle}>📋 Agendamentos</Text>
        
        {loading && !refreshing ? (
          <ActivityIndicator size="large" color="#FF6B35" style={styles.loader} />
        ) : (
          <FlatList
            data={agendamentos}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            refreshing={refreshing}
            onRefresh={onRefresh}
            ListEmptyComponent={
              <Text style={styles.emptyText}>Nenhum agendamento ainda. Faça o primeiro!</Text>
            }
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </TouchableWithoutFeedback>
  );
}

// Estilos do aplicativo
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  form: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    backgroundColor: '#F9F9F9',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  button: {
    backgroundColor: '#FF6B35',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 5,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  listaTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  itemCard: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  itemHorario: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  itemData: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  itemServico: {
    fontSize: 15,
    color: '#555',
  },
  loader: {
    marginTop: 50,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    marginTop: 50,
  },
});