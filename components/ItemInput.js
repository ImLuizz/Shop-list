import { useState } from 'react';
import { StyleSheet, View, TextInput, Button } from 'react-native';

export default function ItemInput(props) {

  const [enteredText, setEnteredText] = useState('');
  function inputHandler(text) {
    setEnteredText(text);
  }

  
  function addItemHandler() {
    props.onAddItem(enteredText);
    setEnteredText(''); // Limpa o campo após adição (Two-Way Binding fecha o ciclo)
  }

  return (
    <View style={styles.inputContainer}>

      <TextInput
        style={styles.textInput}
        placeholder="Ex: Arroz, Feijão, Leite..."
        placeholderTextColor="#aaa"
        onChangeText={inputHandler}
        value={enteredText}
        returnKeyType="done"
        onSubmitEditing={addItemHandler}
      />
      <View style={styles.buttonWrapper}>
        <Button
          title="Adicionar"
          onPress={addItemHandler}
          color="#2d6a4f"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d0e8d8',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 10,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#f9fbfa',
  },
  buttonWrapper: {
    borderRadius: 8,
    overflow: 'hidden',
  },
});
