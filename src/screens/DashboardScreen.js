import React, { useContext } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Title, Paragraph, useTheme, List, Divider } from 'react-native-paper';
import { AppContext } from '../context/AppContext';
import { ShoppingCart, TrendingDown, TrendingUp, Package } from 'lucide-react-native';

const DashboardScreen = () => {
  const { products, sales, transactions } = useContext(AppContext);
  const theme = useTheme();

  const totalEntradas = transactions
    .filter(t => t.type === 'entrada')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalSaidas = transactions
    .filter(t => t.type === 'saida')
    .reduce((acc, t) => acc + t.amount, 0);

  const saldo = totalEntradas - totalSaidas;

  const lowStockProducts = products.filter(p => p.stock < 5);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Resumo Financeiro</Title>
        <Text style={styles.headerSubtitle}>Carangola - MG</Text>
      </View>

      <View style={styles.cardsRow}>
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <TrendingUp color={theme.colors.success} size={20} />
              <Title style={styles.cardTitle}>Entradas</Title>
            </View>
            <Paragraph style={[styles.amount, { color: theme.colors.success }]}>
              R$ {totalEntradas.toFixed(2)}
            </Paragraph>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <TrendingDown color={theme.colors.error} size={20} />
              <Title style={styles.cardTitle}>Saídas</Title>
            </View>
            <Paragraph style={[styles.amount, { color: theme.colors.error }]}>
              R$ {totalSaidas.toFixed(2)}
            </Paragraph>
          </Card.Content>
        </Card>
      </View>

      <Card style={[styles.cardFull, { marginTop: 10 }]}>
        <Card.Content>
          <Title style={styles.cardTitle}>Saldo Atual</Title>
          <Paragraph style={[styles.saldoAmount, { color: saldo >= 0 ? theme.colors.primary : theme.colors.error }]}>
            R$ {saldo.toFixed(2)}
          </Paragraph>
        </Card.Content>
      </Card>

      <View style={styles.section}>
        <Title style={styles.sectionTitle}>Alertas de Estoque</Title>
        {lowStockProducts.length > 0 ? (
          lowStockProducts.map(p => (
            <List.Item
              key={p.id}
              title={p.name}
              description={`Estoque baixo: apenas ${p.stock} unidades`}
              left={props => <Package {...props} color={theme.colors.warning} />}
              style={styles.listItem}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>Estoque em dia!</Text>
        )}
      </View>

      <View style={styles.section}>
        <Title style={styles.sectionTitle}>Últimas Transações</Title>
        {transactions.slice(-5).reverse().map((t, index) => (
          <React.Fragment key={t.id}>
            <List.Item
              title={t.description}
              description={new Date(t.date).toLocaleDateString('pt-BR')}
              right={() => (
                <Text style={{ 
                  color: t.type === 'entrada' ? theme.colors.success : theme.colors.error,
                  fontWeight: 'bold',
                  alignSelf: 'center'
                }}>
                  {t.type === 'entrada' ? '+' : '-'} R$ {t.amount.toFixed(2)}
                </Text>
              )}
            />
            {index < 4 && <Divider />}
          </React.Fragment>
        ))}
      </View>
      <View style={{ height: 20 }} />
    </ScrollView>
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
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    flex: 0.48,
    elevation: 4,
  },
  cardFull: {
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    marginLeft: 8,
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  saldoAmount: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    marginBottom: 12,
  },
  listItem: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 8,
    elevation: 1,
  },
  emptyText: {
    fontStyle: 'italic',
    color: '#666',
  }
});

export default DashboardScreen;
