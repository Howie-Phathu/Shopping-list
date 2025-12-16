import AsyncStorage from '@react-native-async-storage/async-storage';
import { saveItemsToStorage } from './persistence';

const STORAGE_KEY = '@shopping_list_items';

// Middleware to automatically save to AsyncStorage on state changes
export const persistenceMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // List of actions that should trigger a save
  const actionsToSave = [
    'shoppingList/addItem',
    'shoppingList/editItem',
    'shoppingList/deleteItem',
    'shoppingList/togglePurchased',
    'shoppingList/clearAll',
  ];

  if (actionsToSave.includes(action.type)) {
    const state = store.getState();
    const items = state.shoppingList.items;
    
    // Save asynchronously without blocking
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)).catch((error) => {
      console.error('Error saving to storage:', error);
    });
  }

  return result;
};

