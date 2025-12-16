import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const shoppingListSlice = createSlice({
  name: 'shoppingList',
  initialState,
  reducers: {
    // Load items from storage
    loadItems: (state, action) => {
      state.items = action.payload;
      state.loading = false;
      state.error = null;
    },
    
    // Set loading state
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    // Set error state
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    
    // Add a new item
    addItem: (state, action) => {
      const newItem = {
        id: Date.now().toString(),
        name: action.payload.name,
        quantity: action.payload.quantity || '1',
        purchased: false,
        createdAt: new Date().toISOString(),
      };
      state.items.push(newItem);
      state.error = null;
    },
    
    // Edit an existing item
    editItem: (state, action) => {
      const { id, name, quantity } = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        if (name !== undefined) item.name = name;
        if (quantity !== undefined) item.quantity = quantity;
      }
      state.error = null;
    },
    
    // Delete an item
    deleteItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      state.error = null;
    },
    
    // Toggle purchased status
    togglePurchased: (state, action) => {
      const item = state.items.find(item => item.id === action.payload);
      if (item) {
        item.purchased = !item.purchased;
      }
    },
    
    // Clear all items
    clearAll: (state) => {
      state.items = [];
      state.error = null;
    },
  },
});

export const {
  loadItems,
  setLoading,
  setError,
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
  clearAll,
} = shoppingListSlice.actions;

export default shoppingListSlice.reducer;

