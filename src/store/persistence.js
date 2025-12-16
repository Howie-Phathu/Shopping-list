import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadItems, setLoading, setError } from './slices/shoppingListSlice';

const STORAGE_KEY = '@shopping_list_items';

// Load items from AsyncStorage
export const loadItemsFromStorage = () => {
  return async (dispatch) => {
    try {
      dispatch(setLoading(true));
      const storedItems = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedItems) {
        const items = JSON.parse(storedItems);
        dispatch(loadItems(items));
      } else {
        dispatch(loadItems([]));
      }
    } catch (error) {
      dispatch(setError('Failed to load shopping list'));
      console.error('Error loading items:', error);
    }
  };
};

// Save items to AsyncStorage
export const saveItemsToStorage = (items) => {
  return async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Error saving items:', error);
      throw error;
    }
  };
};

