import React, { useContext, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Card, Title, Paragraph, useTheme, List, Modal, Portal, Provider, Divider, SegmentedButtons, Text } from 'react-native-paper';
import { AppContext } from '../context/AppContext';
import { TrendingDown, TrendingUp, Plus } from 'lucide-react-native';

const TransactionsScreen = () => {
  const { transactions, addTransaction } = useContext(AppContext);
  const theme = useTheme();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [type, setType] = useState('saida');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  const handleSaveTransaction = () => {
    if (!description || !amount) {
      Alert.alert('Erro', 'Por favor preencha todos os campos obrigatórios.');
      return;
    }

    addTransaction({
      type,
      description,
      amount: parseFloat(amount),
    });

    setIsModalVisible(false);
    setDescription('');
    setAmount('');
    Alert.alert('Sucesso', 'Transação registrada!');
  };

  return (
    <Provider>
      <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.header}>
          <Title style={styles.headerTitle}>Fluxo de Caixa</Title>
          <Text style={styles.headerSubtitle}>Entradas e Saídas extras</Text>
        </View>

        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Novo Registro</Title>
            <Button 
              mode="contained" 
              onPress={() => setIsModalVisible(true)}
              style={styles.button}
              icon={() => <Plus color="white" size={20} />}
            >
              Registrar Movimentação
            </Button>
          </Card.Content>
        </Card>

        <View style={styles.section}>
          <Title style={styles.sectionTitle}>Histórico Geral</Title>
          {transactions.length > 0 ? (
            transactions.slice().reverse().map((t, index) => (
              <React.Fragment key={t.id}>
                <List.Item
                  title={t.description}
                  description={new Date(t.date).toLocaleString('pt-BR')}
                  left={props => (
                    t.type === 'entrada' 
                      ? <TrendingUp {...props} color={theme.colors.success} />
                      : <TrendingDown {...props} color={theme.colors.error} />
                  )}
                  right={() => (
                    <Text style={{ 
                      color: t.type === 'entrada' ? theme.colors.success : theme.colors.error,
                      fontWeight: 'bold',
                      alignSelf: 'center'
                    }}>
                      {t.type === 'entrada' ? '+' : '-'} R$ {t.amount.toFixed(2)}
                    </Text>
                  )}
                  style={styles.listItem}
                />
                {index < transactions.length - 1 && <Divider />}
              </React.Fragment>
            ))
          ) : (
            <Text style={styles.emptyText}>Nenhuma transação registrada.</Text>
          )}
        </View>
        <View style={{ height: 20 }} />

        <Portal>
          <Modal visible={isModalVisible} onDismiss={() => setIsModalVisible(false)} contentContainerStyle={styles.modal}>
            <Title style={styles.modalTitle}>Registrar Movimentação</Title>
            
            <SegmentedButtons
              value={type}
              onValueChange={setType}
              buttons={[
                { value: 'entrada', label: 'Entrada', icon: 'plus' },
                { value: 'saida', label: 'Saída', icon: 'minus' },
              ]}
              style={styles.segmentedButtons}
            />

            <TextInput 
              label="Descrição" 
              value={description} 
              onChangeText={setDescription} 
              style={styles.input} 
              mode="outlined" 
              placeholder="Ex: Pagamento de conta, Venda extra, etc."
            />
            <TextInput 
              label="Valor (R$)" 
              value={amount} 
              onChangeText={setAmount} 
              keyboardType="numeric" 
              style={styles.input} 
              mode="outlined" 
            />

            <Button mode="contained" onPress={handleSaveTransaction} style={styles.modalButton}>
              Salvar Registro
            </Button>
            <Button mode="text" onPress={() => setIsModalVisible(false)}>Cancelar</Button>
          </Modal>
        </Portal>
      </ScrollView>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#666',
  },
  card: {
    elevation: 4,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
  },
  section: {
    marginTop: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    marginBottom: 12,
    marginLeft: 16,
    marginTop: 16,
  },
  listItem: {
    paddingVertical: 8,
  },
  emptyText: {
    padding: 20,
    textAlign: 'center',
    fontStyle: 'italic',
    color: '#666',
  },
  modal: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
  modalTitle: {
    marginBottom: 16,
    textAlign: 'center',
  },
  segmentedButtons: {
    marginBottom: 16,
  },
  input: {
    marginBottom: 12,
  },
  modalButton: {
    marginTop: 10,
  }
});

export default TransactionsScreen;
