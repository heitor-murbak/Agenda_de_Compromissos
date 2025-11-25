import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import { getAllCompromissos, deleteCompromisso } from '../database';

export default function DetailsScreen({ route, navigation }) {
  const { id } = route.params;
  const [item, setItem] = useState(null);

  async function load() {
    try {
      const all = await getAllCompromissos();
      const found = all.find(i => i.id === id);
      setItem(found || null);
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    const unsub = navigation.addListener('focus', () => load());
    load();
    return unsub;
  }, [navigation]);

  async function remove() {
    Alert.alert('Confirmar', 'Deseja excluir este compromisso?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await deleteCompromisso(id);
          navigation.navigate('Home');
        }
      }
    ]);
  }

  if (!item) return <View style={styles.container}><Text>Carregando...</Text></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.titulo}</Text>
      <Text style={styles.text}>{item.descricao}</Text>
      <Text style={styles.text}>Data: {item.data}</Text>
      <Text style={styles.text}>Hora: {item.hora}</Text>

      <View style={styles.row}>
        <Button title="Editar" onPress={() => navigation.navigate('Add', { item })} />
        <Button title="Excluir" onPress={remove} color="#d9534f" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, flex: 1 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  text: { marginBottom: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }
});
