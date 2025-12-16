# Shopping List App - React Native with Redux

A feature-rich shopping list application built with React Native and Redux Toolkit for state management. This app allows users to manage their shopping items with full CRUD operations, persistence, and accessibility features.

## Features

- ✅ **Add Items**: Add new shopping items with name and quantity
- ✅ **Edit Items**: Modify item names and quantities
- ✅ **Delete Items**: Remove items from the list with confirmation
- ✅ **Mark as Purchased**: Toggle purchased status with checkboxes
- ✅ **Persistent Storage**: Data persists between app sessions using AsyncStorage
- ✅ **User Feedback**: Toast notifications for all actions
- ✅ **Error Handling**: Validation and error messages
- ✅ **Accessibility**: Full support for screen readers and accessibility features
- ✅ **Modern UI**: Clean and intuitive user interface

## Technical Stack

- **React Native**: 0.72.6
- **Expo**: ~49.0.0
- **Redux Toolkit**: ^1.9.7
- **React Redux**: ^8.1.3
- **AsyncStorage**: @react-native-async-storage/async-storage
- **Toast Messages**: react-native-toast-message

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- For iOS: Xcode (Mac only)
- For Android: Android Studio

## Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd shop
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the Expo development server**:
   ```bash
   npm start
   ```

4. **Run on your device**:
   - **iOS**: Press `i` in the terminal or scan the QR code with the Expo Go app
   - **Android**: Press `a` in the terminal or scan the QR code with the Expo Go app
   - **Web**: Press `w` in the terminal

## Project Structure

```
shop/
├── src/
│   ├── components/
│   │   ├── AddItem.js          # Component for adding new items
│   │   └── ShoppingList.js     # Component for displaying and managing items
│   ├── store/
│   │   ├── slices/
│   │   │   └── shoppingListSlice.js    # Redux slice with actions and reducers
│   │   ├── persistence.js              # Functions for loading/saving data
│   │   ├── persistenceMiddleware.js    # Middleware for auto-saving
│   │   └── store.js                    # Redux store configuration
│   └── __tests__/
│       └── shoppingListSlice.test.js   # Unit tests for Redux slice
├── App.js                      # Main application component
├── app.json                    # Expo configuration
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## Redux Architecture

### Store Structure

```javascript
{
  shoppingList: {
    items: [
      {
        id: string,
        name: string,
        quantity: string,
        purchased: boolean,
        createdAt: string
      }
    ],
    loading: boolean,
    error: string | null
  }
}
```

### Actions

- `addItem({ name, quantity })`: Add a new item to the list
- `editItem({ id, name, quantity })`: Edit an existing item
- `deleteItem(id)`: Delete an item from the list
- `togglePurchased(id)`: Toggle the purchased status of an item
- `clearAll()`: Clear all items from the list
- `loadItems(items)`: Load items from storage
- `setLoading(boolean)`: Set loading state
- `setError(message)`: Set error message

## Usage Guide

### Adding Items

1. Enter the item name in the "Item Name" field
2. Enter the quantity in the "Quantity" field
3. Tap the "Add Item" button
4. The item will appear in your shopping list

### Editing Items

1. Tap the "Edit" button next to any item
2. Modify the name or quantity in the modal
3. Tap "Save" to apply changes or "Cancel" to discard

### Deleting Items

1. Tap the "Delete" button next to any item
2. Confirm the deletion in the alert dialog

### Marking Items as Purchased

1. Tap the checkbox next to any item
2. The item will be marked as purchased and visually distinguished

## Persistence

The app uses AsyncStorage to persist data locally on the device. All changes are automatically saved when:
- Items are added
- Items are edited
- Items are deleted
- Items are marked as purchased/unpurchased

Data is automatically loaded when the app starts.

## Testing

Run tests using Jest:

```bash
npm test
```

The test suite includes:
- Redux reducer tests
- Action creator tests
- State management tests

## Accessibility Features

The app includes comprehensive accessibility support:

- **Screen Reader Support**: All interactive elements have proper labels
- **ARIA Attributes**: Appropriate roles and states for UI components
- **Keyboard Navigation**: Full keyboard support for all actions
- **High Contrast**: Clear visual indicators for purchased items
- **Touch Targets**: Adequate sizing for all interactive elements

## Error Handling

The app includes validation and error handling for:

- Empty item names
- Invalid quantities
- Duplicate items
- Storage errors
- Network errors (if applicable)

## Development

### Adding New Features

1. **New Redux Actions**: Add to `src/store/slices/shoppingListSlice.js`
2. **New Components**: Add to `src/components/`
3. **New Tests**: Add to `src/store/__tests__/`

### Code Style

- Use functional components with hooks
- Follow React Native best practices
- Maintain consistent naming conventions
- Add comments for complex logic

## Troubleshooting

### Common Issues

1. **Metro bundler errors**: Clear cache with `expo start -c`
2. **AsyncStorage not working**: Ensure `@react-native-async-storage/async-storage` is installed
3. **Redux errors**: Check that the store is properly configured and Provider wraps the app

### Debugging

- Use React Native Debugger for Redux state inspection
- Check console logs for errors
- Use Expo DevTools for debugging

## Future Enhancements

Potential features for future versions:

- Categories for items
- Shopping list sharing
- Cloud sync
- Barcode scanning
- Price tracking
- Shopping history

## License

This project is created for educational purposes.

## Author

Created as part of Task 4 - React Native Shopping List App assignment.

## Support

For issues or questions, please refer to the documentation or contact the development team.

