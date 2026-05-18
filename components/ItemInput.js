import { useState } from 'react';
import { StyleSheet, View, TextInput, Button, Modal, Text } from 'react-native';

export default function ItemInput(props) {

  const [enteredText, setEnteredText] = useState('');

  function inputHandler(text) {
    setEnteredText(text);
  }

  function addItemHandler() {
    props.onAddItem(enteredText);
    setEnteredText('');
  }

  return (
    <Modal visible={props.visible} animationType="slide">
      <View style={styles.inputContainer}>

        <Text style={styles.modalTitle}>🛒 Novo Item</Text>

        <TextInput
          style={styles.textInput}
          placeholder="Ex: Arroz, Feijão, Leite..."
          placeholderTextColor="#aaa"
          onChangeText={inputHandler}
          value={enteredText}
          returnKeyType="done"
          onSubmitEditing={addItemHandler}
        />

        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <Button
              title="Cancelar"
              onPress={props.onCancel}
              color="#f31282"
            />
          </View>
          <View style={styles.button}>
            <Button
              title="Adicionar"
              onPress={addItemHandler}
              color="#2d6a4f"
            />
          </View>
        </View>

      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#311b6b',
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e4d0ff',
    marginBottom: 20,
  },
  textInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#e4d0ff',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    color: '#fff',
    backgroundColor: '#200364',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 16,
  },
  button: {
    width: '40%',
    marginHorizontal: 8,
    borderRadius: 8,
    overflow: 'hidden',
  },
});
