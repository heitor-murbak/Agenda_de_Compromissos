import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Alert, Text } from 'react-native';
import { insertCompromisso, updateCompromisso, getAllCompromissos } from '../database';

export default function AddScreen({ navigation, route }) {
  const editing = route.params && route.params.item;
  const item = editing ? route.params.item : null;

  const [titulo, setTitulo] = useState(item ? item.titulo : '');
  const [descricao, setDescricao] = useState(item ? item.descricao : '');
  const [data, setData] = useState(item ? item.data : '');
  const [hora, setHora] = useState(item ? item.hora : '');

  async function save() {
    if (!titulo.trim()) {
      Alert.alert('Erro', 'Título é obrigatório.');
      return;
    }
    try {
      if (editing) {
        await updateCompromisso({ id: item.id, titulo, descricao, data, hora });
      } else {
        await insertCompromisso({ titulo, descricao, data, hora });
      }
      navigation.goBack();
    } catch (e) {
      console.log(e);
      Alert.alert('Erro', 'Não foi possível salvar.');
    }
  }

  return (
    <View style={styles.container}>
      <Text>Título</Text>
      <TextInput style={styles.input} value={titulo} onChangeText={setTitulo} placeholder="Ex: Reunião" />
      <Text>Descrição</Text>
      <TextInput style={styles.input} value={descricao} onChangeText={setDescricao} placeholder="Detalhes (opcional)" />
      <Text>Data (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} value={data} onChangeText={setData} placeholder="2025-11-25" />
      <Text>Hora (HH:MM)</Text>
      <TextInput style={styles.input} value={hora} onChangeText={setHora} placeholder="14:30" />
      <View style={styles.btn}>
        <Button title="Salvar" onPress={save} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, flex: 1 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 12, borderRadius: 4 },
  btn: { marginTop: 8 }
});
