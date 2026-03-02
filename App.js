import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Provider as PaperProvider, BottomNavigation, Text } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from './src/context/AppContext';
import { theme } from './src/theme/theme';

import DashboardScreen from './src/screens/DashboardScreen';
import SalesScreen from './src/screens/SalesScreen';
import InventoryScreen from './src/screens/InventoryScreen';
import TransactionsScreen from './src/screens/TransactionsScreen';

export default function App() {
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'dashboard', title: 'Resumo', focusedIcon: 'view-dashboard', unfocusedIcon: 'view-dashboard-outline' },
    { key: 'sales', title: 'Vendas', focusedIcon: 'cart', unfocusedIcon: 'cart-outline' },
    { key: 'inventory', title: 'Estoque', focusedIcon: 'package-variant', unfocusedIcon: 'package-variant-closed' },
    { key: 'transactions', title: 'Fluxo', focusedIcon: 'swap-horizontal', unfocusedIcon: 'swap-horizontal' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    dashboard: DashboardScreen,
    sales: SalesScreen,
    inventory: InventoryScreen,
    transactions: TransactionsScreen,
  });

  return (
    <SafeAreaProvider>
      <AppProvider>
        <PaperProvider theme={theme}>
          <BottomNavigation
            navigationState={{ index, routes }}
            onIndexChange={setIndex}
            renderScene={renderScene}
            barStyle={{ backgroundColor: '#fff' }}
            activeColor={theme.colors.primary}
          />
        </PaperProvider>
      </AppProvider>
    </SafeAreaProvider>
  );
}
