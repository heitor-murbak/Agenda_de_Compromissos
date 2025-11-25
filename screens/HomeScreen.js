import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Button } from 'react-native';
import { initDB, getAllCompromissos } from '../database';

export default function HomeScreen({ navigation }) {
  const [items, setItems] = useState([]);

  async function load() {
    try {
      await initDB();
      const data = await getAllCompromissos();
      setItems(data);
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      load();
    });
    load();
    return unsubscribe;
  }, [navigation]);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Details', { id: item.id })}>
      <View>
        <Text style={styles.title}>{item.titulo}</Text>
        <Text>{item.data} {item.hora}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={i => i.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={{padding:20}}>Nenhum compromisso ainda.</Text>}
      />
      <View style={styles.addButton}>
        <Button title="Adicionar +" onPress={() => navigation.navigate('Add')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },
  title: { fontSize: 16, fontWeight: '600' },
  addButton: { padding: 12 }
});
