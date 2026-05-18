import { StyleSheet, View, Text, Pressable } from 'react-native';

export default function ListItem(props) {
  return (
    <Pressable
      android_ripple={{ color: '#1b4332' }}
      onPress={props.onDeleteItem.bind(this, props.id)}
      style={({ pressed }) => [
        styles.itemContainer,
        pressed && styles.pressedItem,
      ]}
    >
      <View style={styles.itemContent}>
        <Text style={styles.itemIcon}>🛒</Text>
        <Text style={styles.itemText}>{props.text}</Text>
        <Text style={styles.deleteHint}>toque para remover</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    marginVertical: 5,
    borderRadius: 10,
    overflow: 'hidden',   // necessário para o ripple respeitar o borderRadius no Android
    backgroundColor: '#2d6a4f',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
    elevation: 2,
  },
  pressedItem: {
    opacity: 0.5,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  itemIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  itemText: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  deleteHint: {
    color: '#95d5b2',
    fontSize: 11,
  },
});
