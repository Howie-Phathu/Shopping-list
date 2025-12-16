import shoppingListReducer, {
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
  clearAll,
  loadItems,
  setLoading,
  setError,
} from '../slices/shoppingListSlice';

describe('shoppingListSlice', () => {
  const initialState = {
    items: [],
    loading: false,
    error: null,
  };

  it('should return the initial state', () => {
    expect(shoppingListReducer(undefined, {})).toEqual(initialState);
  });

  it('should handle addItem', () => {
    const action = addItem({ name: 'Milk', quantity: '2' });
    const state = shoppingListReducer(initialState, action);
    
    expect(state.items).toHaveLength(1);
    expect(state.items[0].name).toBe('Milk');
    expect(state.items[0].quantity).toBe('2');
    expect(state.items[0].purchased).toBe(false);
    expect(state.items[0].id).toBeDefined();
  });

  it('should handle editItem', () => {
    const stateWithItem = {
      ...initialState,
      items: [
        { id: '1', name: 'Milk', quantity: '2', purchased: false },
      ],
    };
    
    const action = editItem({ id: '1', name: 'Almond Milk', quantity: '3' });
    const state = shoppingListReducer(stateWithItem, action);
    
    expect(state.items[0].name).toBe('Almond Milk');
    expect(state.items[0].quantity).toBe('3');
  });

  it('should handle deleteItem', () => {
    const stateWithItems = {
      ...initialState,
      items: [
        { id: '1', name: 'Milk', quantity: '2', purchased: false },
        { id: '2', name: 'Bread', quantity: '1', purchased: false },
      ],
    };
    
    const action = deleteItem('1');
    const state = shoppingListReducer(stateWithItems, action);
    
    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe('2');
  });

  it('should handle togglePurchased', () => {
    const stateWithItem = {
      ...initialState,
      items: [
        { id: '1', name: 'Milk', quantity: '2', purchased: false },
      ],
    };
    
    const action = togglePurchased('1');
    const state = shoppingListReducer(stateWithItem, action);
    
    expect(state.items[0].purchased).toBe(true);
    
    const state2 = shoppingListReducer(state, action);
    expect(state2.items[0].purchased).toBe(false);
  });

  it('should handle clearAll', () => {
    const stateWithItems = {
      ...initialState,
      items: [
        { id: '1', name: 'Milk', quantity: '2', purchased: false },
        { id: '2', name: 'Bread', quantity: '1', purchased: false },
      ],
    };
    
    const action = clearAll();
    const state = shoppingListReducer(stateWithItems, action);
    
    expect(state.items).toHaveLength(0);
  });

  it('should handle loadItems', () => {
    const items = [
      { id: '1', name: 'Milk', quantity: '2', purchased: false },
    ];
    
    const action = loadItems(items);
    const state = shoppingListReducer(initialState, action);
    
    expect(state.items).toEqual(items);
    expect(state.loading).toBe(false);
    expect(state.error).toBe(null);
  });

  it('should handle setLoading', () => {
    const action = setLoading(true);
    const state = shoppingListReducer(initialState, action);
    
    expect(state.loading).toBe(true);
  });

  it('should handle setError', () => {
    const action = setError('Test error');
    const state = shoppingListReducer(initialState, action);
    
    expect(state.error).toBe('Test error');
    expect(state.loading).toBe(false);
  });
});

