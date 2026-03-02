import React, { useContext, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Card, Title, Paragraph, useTheme, List, Modal, Portal, Provider, Divider, FAB, Text } from 'react-native-paper';
import { AppContext } from '../context/AppContext';
import { Package, Plus, Trash2, Edit2 } from 'lucide-react-native';

const InventoryScreen = () => {
  const { products, addProduct, updateProduct } = useContext(AppContext);
  const theme = useTheme();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('');

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setName(product.name);
      setPrice(product.price.toString());
      setStock(product.stock.toString());
      setCategory(product.category);
    } else {
      setEditingProduct(null);
      setName('');
      setPrice('');
      setStock('');
      setCategory('');
    }
    setIsModalVisible(true);
  };

  const handleSaveProduct = () => {
    if (!name || !price || !stock) {
      Alert.alert('Erro', 'Por favor preencha todos os campos obrigatórios.');
      return;
    }

    const productData = {
      name,
      price: parseFloat(price),
      stock: parseInt(stock),
      category: category || 'Geral',
    };

    if (editingProduct) {
      updateProduct({ ...productData, id: editingProduct.id });
      Alert.alert('Sucesso', 'Produto atualizado!');
    } else {
      addProduct(productData);
      Alert.alert('Sucesso', 'Produto adicionado!');
    }

    setIsModalVisible(false);
  };

  return (
    <Provider>
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Title style={styles.headerTitle}>Estoque de Produtos</Title>
            <Text style={styles.headerSubtitle}>Gerencie seus itens</Text>
          </View>

          <View style={styles.section}>
            {products.length > 0 ? (
              products.map((p, index) => (
                <React.Fragment key={p.id}>
                  <List.Item
                    title={p.name}
                    description={`R$ ${p.price.toFixed(2)} - Estoque: ${p.stock} - ${p.category}`}
                    left={props => <Package {...props} color={p.stock < 5 ? theme.colors.error : theme.colors.primary} />}
                    right={props => (
                      <View style={styles.itemActions}>
                        <Button compact icon={() => <Edit2 size={16} color={theme.colors.primary} />} onPress={() => handleOpenModal(p)} />
                      </View>
                    )}
                    style={styles.listItem}
                  />
                  {index < products.length - 1 && <Divider />}
                </React.Fragment>
              ))
            ) : (
              <Text style={styles.emptyText}>Nenhum produto cadastrado.</Text>
            )}
          </View>
        </ScrollView>

        <Portal>
          <Modal visible={isModalVisible} onDismiss={() => setIsModalVisible(false)} contentContainerStyle={styles.modal}>
            <Title style={styles.modalTitle}>{editingProduct ? 'Editar Produto' : 'Novo Produto'}</Title>
            
            <TextInput label="Nome do Produto" value={name} onChangeText={setName} style={styles.input} mode="outlined" />
            <TextInput label="Preço (R$)" value={price} onChangeText={setPrice} keyboardType="numeric" style={styles.input} mode="outlined" />
            <TextInput label="Estoque Inicial" value={stock} onChangeText={setStock} keyboardType="numeric" style={styles.input} mode="outlined" />
            <TextInput label="Categoria" value={category} onChangeText={setCategory} style={styles.input} mode="outlined" />

            <Button mode="contained" onPress={handleSaveProduct} style={styles.modalButton}>
              Salvar
            </Button>
            <Button mode="text" onPress={() => setIsModalVisible(false)}>Cancelar</Button>
          </Modal>
        </Portal>

        <FAB
          style={[styles.fab, { backgroundColor: theme.colors.primary }]}
          icon="plus"
          onPress={() => handleOpenModal()}
          color="white"
        />
      </View>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 80,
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
  section: {
    marginTop: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    elevation: 2,
  },
  listItem: {
    paddingVertical: 8,
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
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
  input: {
    marginBottom: 12,
  },
  modalButton: {
    marginTop: 10,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  }
});

export default InventoryScreen;
