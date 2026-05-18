import { useState } from 'react';
import { StyleSheet, View, FlatList, Text, Button } from 'react-native';
import ItemInput from './components/ItemInput';
import ListItem from './components/ListItem';

export default function App() {

  const [modalIsVisible, setModalIsVisible] = useState(false);
  const [shoppingList, setShoppingList] = useState([]);

  function startAddGoalHandler() {
    setModalIsVisible(true);
  }

  function endAddGoalHandler() {
    setModalIsVisible(false);
  }

  function addItemHandler(enteredItemText) {
    if (!enteredItemText || enteredItemText.trim() === '') return;

    setShoppingList((currentList) => [
      ...currentList,
      { text: enteredItemText.trim(), id: Math.random().toString() },
    ]);
    endAddGoalHandler();
  }

  function deleteItemHandler(id) {
    setShoppingList((currentList) => {
      return currentList.filter((item) => item.id !== id);
    });
  }

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>🛒 Minha Lista de Compras</Text>
      </View>

      <View style={styles.addButtonWrapper}>
        <Button
          title="Adicionar Novo Objetivo"
          color="#2d6a4f"
          onPress={startAddGoalHandler}
        />
      </View>

      <ItemInput
        visible={modalIsVisible}
        onAddItem={addItemHandler}
        onCancel={endAddGoalHandler}
      />

      {shoppingList.length > 0 && (
        <Text style={styles.counter}>
          {shoppingList.length} {shoppingList.length === 1 ? 'item' : 'itens'} na lista
        </Text>
      )}

      <View style={styles.listContainer}>
        {shoppingList.length === 0 ? (
          <Text style={styles.emptyText}>
            Nenhum item ainda. Adicione algo acima! 👆
          </Text>
        ) : (
          <FlatList
            data={shoppingList}
            renderItem={(itemData) => (
              <ListItem
                text={itemData.item.text}
                id={itemData.item.id}
                onDeleteItem={deleteItemHandler}
              />
            )}
            keyExtractor={(item) => item.id}
            alwaysBounceVertical={false}
          />
        )}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  header: {
    marginBottom: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d6a4f',
  },
  addButtonWrapper: {
    marginBottom: 16,
    borderRadius: 8,
    overflow: 'hidden',
  },
  counter: {
    fontSize: 13,
    color: '#888',
    marginBottom: 8,
    marginLeft: 4,
  },
  listContainer: {
    flex: 1,
  },
  emptyText: {
    textAlign: 'center',
    color: '#aaa',
    marginTop: 60,
    fontSize: 16,
  },
});
