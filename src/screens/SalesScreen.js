import React, { useContext, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Card, Title, Paragraph, useTheme, List, Modal, Portal, Provider, Text } from 'react-native-paper';
import { AppContext } from '../context/AppContext';
import { ShoppingCart, Plus, Minus } from 'lucide-react-native';

const SalesScreen = () => {
  const { products, addSale } = useContext(AppContext);
  const theme = useTheme();
  
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleAddSale = () => {
    if (!selectedProduct) return;
    
    if (selectedProduct.stock < quantity) {
      Alert.alert('Erro', 'Estoque insuficiente para este produto!');
      return;
    }

    const total = selectedProduct.price * quantity;
    addSale({
      productId: selectedProduct.id,
      quantity: quantity,
      total: total,
    });

    setIsModalVisible(false);
    setSelectedProduct(null);
    setQuantity(1);
    Alert.alert('Sucesso', 'Venda realizada com sucesso!');
  };

  const increaseQuantity = () => setQuantity(q => q + 1);
  const decreaseQuantity = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  return (
    <Provider>
      <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.header}>
          <Title style={styles.headerTitle}>Registrar Venda</Title>
          <Text style={styles.headerSubtitle}>Entradas de hoje</Text>
        </View>

        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Novo Registro</Title>
            <Button 
              mode="contained" 
              onPress={() => setIsModalVisible(true)}
              style={styles.button}
              icon={() => <ShoppingCart color="white" size={20} />}
            >
              Escolher Produto
            </Button>
          </Card.Content>
        </Card>

        <View style={styles.section}>
          <Title style={styles.sectionTitle}>Histórico de Vendas</Title>
          {/* Recent sales history list could go here */}
          <Text style={styles.emptyText}>Últimas vendas do dia...</Text>
        </View>

        <Portal>
          <Modal visible={isModalVisible} onDismiss={() => setIsModalVisible(false)} contentContainerStyle={styles.modal}>
            <Title style={styles.modalTitle}>Escolha o Produto</Title>
            <ScrollView style={styles.productList}>
              {products.map(p => (
                <List.Item
                  key={p.id}
                  title={p.name}
                  description={`R$ ${p.price.toFixed(2)} - Estoque: ${p.stock}`}
                  onPress={() => setSelectedProduct(p)}
                  style={[
                    styles.productItem,
                    selectedProduct?.id === p.id && { backgroundColor: theme.colors.primary + '20' }
                  ]}
                />
              ))}
            </ScrollView>

            {selectedProduct && (
              <View style={styles.quantityContainer}>
                <Text style={styles.quantityLabel}>Quantidade:</Text>
                <View style={styles.quantityControls}>
                  <Button mode="outlined" compact onPress={decreaseQuantity} icon={() => <Minus size={16} />} />
                  <Text style={styles.quantityValue}>{quantity}</Text>
                  <Button mode="outlined" compact onPress={increaseQuantity} icon={() => <Plus size={16} />} />
                </View>
                <Title style={styles.totalLabel}>Total: R$ {(selectedProduct.price * quantity).toFixed(2)}</Title>
              </View>
            )}

            <Button 
              mode="contained" 
              onPress={handleAddSale} 
              disabled={!selectedProduct}
              style={styles.modalButton}
            >
              Confirmar Venda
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
  },
  cardTitle: {
    fontSize: 18,
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    marginBottom: 12,
  },
  emptyText: {
    fontStyle: 'italic',
    color: '#666',
  },
  modal: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 8,
    maxHeight: '80%',
  },
  modalTitle: {
    marginBottom: 16,
    textAlign: 'center',
  },
  productList: {
    maxHeight: 300,
  },
  productItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  quantityContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  quantityLabel: {
    fontSize: 16,
    marginBottom: 8,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  quantityValue: {
    fontSize: 20,
    marginHorizontal: 20,
    fontWeight: 'bold',
  },
  totalLabel: {
    fontSize: 20,
    color: '#1976D2',
    fontWeight: 'bold',
  },
  modalButton: {
    marginTop: 20,
  }
});

export default SalesScreen;
