import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { deleteItem, editItem, togglePurchased } from '../store/slices/shoppingListSlice';
import Toast from 'react-native-toast-message';

const ShoppingList = () => {
  const items = useSelector((state) => state.shoppingList.items);
  const dispatch = useDispatch();
  const [editingItem, setEditingItem] = useState(null);
  const [editName, setEditName] = useState('');
  const [editQuantity, setEditQuantity] = useState('');

  const handleTogglePurchased = (id) => {
    dispatch(togglePurchased(id));
    Toast.show({
      type: 'success',
      text1: 'Item updated',
      position: 'bottom',
    });
  };

  const handleDelete = (id, name) => {
    Alert.alert(
      'Delete Item',
      `Are you sure you want to delete "${name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteItem(id));
            Toast.show({
              type: 'success',
              text1: 'Item deleted',
              text2: `${name} has been removed`,
              position: 'bottom',
            });
          },
        },
      ]
    );
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setEditName(item.name);
    setEditQuantity(item.quantity);
  };

  const handleSaveEdit = () => {
    if (!editName.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Item name cannot be empty',
        position: 'bottom',
      });
      return;
    }

    if (!editQuantity.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Quantity cannot be empty',
        position: 'bottom',
      });
      return;
    }

    dispatch(editItem({
      id: editingItem.id,
      name: editName.trim(),
      quantity: editQuantity.trim(),
    }));

    setEditingItem(null);
    setEditName('');
    setEditQuantity('');

    Toast.show({
      type: 'success',
      text1: 'Item updated',
      text2: 'Changes saved successfully',
      position: 'bottom',
    });
  };

  const renderItem = ({ item }) => (
    <View
      style={[
        styles.itemContainer,
        item.purchased && styles.itemPurchased,
      ]}
      accessibilityRole="listitem"
      accessibilityLabel={`${item.name}, quantity ${item.quantity}, ${item.purchased ? 'purchased' : 'not purchased'}`}
    >
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => handleTogglePurchased(item.id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        accessibilityLabel={`Mark ${item.name} as ${item.purchased ? 'not purchased' : 'purchased'}`}
      >
        <View style={[styles.checkbox, item.purchased && styles.checkboxChecked]}>
          {item.purchased && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </TouchableOpacity>

      <View style={styles.itemInfo}>
        <Text
          style={[
            styles.itemName,
            item.purchased && styles.itemNamePurchased,
          ]}
        >
          {item.name}
        </Text>
        <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
      </View>

      <View style={styles.itemActions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => handleEdit(item)}
          accessibilityRole="button"
          accessibilityLabel={`Edit ${item.name}`}
        >
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(item.id, item.name)}
          accessibilityRole="button"
          accessibilityLabel={`Delete ${item.name}`}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your shopping list is empty</Text>
          <Text style={styles.emptySubtext}>Add items to get started!</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          accessibilityRole="list"
          accessibilityLabel="Shopping list"
        />
      )}

      <Modal
        visible={editingItem !== null}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setEditingItem(null)}
        accessibilityViewIsModal={true}
        accessibilityLabel="Edit item modal"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Item</Text>

            <Text style={styles.label}>Item Name</Text>
            <TextInput
              style={styles.input}
              value={editName}
              onChangeText={setEditName}
              placeholder="Enter item name"
              accessibilityLabel="Item name input"
              accessibilityHint="Enter the name of the shopping item"
            />

            <Text style={styles.label}>Quantity</Text>
            <TextInput
              style={styles.input}
              value={editQuantity}
              onChangeText={setEditQuantity}
              placeholder="Enter quantity"
              keyboardType="numeric"
              accessibilityLabel="Quantity input"
              accessibilityHint="Enter the quantity of the item"
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setEditingItem(null);
                  setEditName('');
                  setEditQuantity('');
                }}
                accessibilityRole="button"
                accessibilityLabel="Cancel editing"
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleSaveEdit}
                accessibilityRole="button"
                accessibilityLabel="Save changes"
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    padding: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemPurchased: {
    opacity: 0.6,
    backgroundColor: '#e8f5e9',
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#4CAF50',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  checkboxChecked: {
    backgroundColor: '#4CAF50',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemNamePurchased: {
    textDecorationLine: 'line-through',
    color: '#666',
  },
  itemQuantity: {
    fontSize: 14,
    color: '#666',
  },
  itemActions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  editButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#f44336',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 24,
    gap: 12,
  },
  modalButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  cancelButton: {
    backgroundColor: '#e0e0e0',
  },
  cancelButtonText: {
    color: '#333',
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
  },
  saveButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});

export default ShoppingList;

