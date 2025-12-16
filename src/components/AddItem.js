import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/slices/shoppingListSlice';
import Toast from 'react-native-toast-message';

const AddItem = () => {
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const dispatch = useDispatch();
  const items = useSelector((state) => state.shoppingList.items);

  const handleAddItem = async () => {
    // Validation
    if (!itemName.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Please enter an item name',
        position: 'bottom',
      });
      return;
    }

    if (!quantity.trim() || isNaN(quantity) || parseInt(quantity) <= 0) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Please enter a valid quantity',
        position: 'bottom',
      });
      return;
    }

    // Check for duplicate items
    const duplicate = items.find(
      item => item.name.toLowerCase().trim() === itemName.toLowerCase().trim()
    );

    if (duplicate) {
      Toast.show({
        type: 'error',
        text1: 'Duplicate Item',
        text2: 'This item already exists in your list',
        position: 'bottom',
      });
      return;
    }

    try {
      dispatch(addItem({ name: itemName.trim(), quantity: quantity.trim() }));

      // Clear inputs
      setItemName('');
      setQuantity('1');

      Toast.show({
        type: 'success',
        text1: 'Item Added',
        text2: `${itemName.trim()} has been added to your list`,
        position: 'bottom',
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to add item. Please try again.',
        position: 'bottom',
      });
    }
  };

  return (
    <View style={styles.container} accessibilityRole="form">
      <Text style={styles.title}>Add New Item</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Item Name</Text>
        <TextInput
          style={styles.input}
          value={itemName}
          onChangeText={setItemName}
          placeholder="Enter item name"
          placeholderTextColor="#999"
          accessibilityLabel="Item name input"
          accessibilityHint="Enter the name of the shopping item you want to add"
          autoCapitalize="words"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Quantity</Text>
        <TextInput
          style={styles.input}
          value={quantity}
          onChangeText={setQuantity}
          placeholder="Enter quantity"
          placeholderTextColor="#999"
          keyboardType="numeric"
          accessibilityLabel="Quantity input"
          accessibilityHint="Enter the quantity of the item"
        />
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAddItem}
        accessibilityRole="button"
        accessibilityLabel="Add item to shopping list"
        accessibilityHint="Adds the entered item to your shopping list"
      >
        <Text style={styles.addButtonText}>Add Item</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 20,
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    color: '#333',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AddItem;

