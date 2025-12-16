import React, { useEffect } from 'react';
import { StyleSheet, View, ScrollView, SafeAreaView, Text } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import { loadItemsFromStorage } from './src/store/persistence';
import ShoppingList from './src/components/ShoppingList';
import AddItem from './src/components/AddItem';
import Toast from 'react-native-toast-message';

const AppContent = () => {
  useEffect(() => {
    // Load items from storage when app starts
    store.dispatch(loadItemsFromStorage());
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        accessibilityRole="main"
        accessibilityLabel="Shopping list application"
      >
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.headerIcon} />
            <View>
              <Text style={styles.headerTitle} accessibilityRole="header">
                Shopping List
              </Text>
              <Text style={styles.headerSubtitle}>
                Manage your shopping items
              </Text>
            </View>
          </View>
        </View>

        <AddItem />
        <ShoppingList />
      </ScrollView>
      <Toast />
    </SafeAreaView>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#ffffff',
    borderRadius: 25,
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#e8f5e9',
  },
});

export default App;

