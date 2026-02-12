import { View, Text, TextInput, Button, Alert } from 'react-native';
import { useState } from 'react';
import { collection, addDoc } from "firebase/firestore";
import { auth } from '../../firebaseConfig';
import { db } from '../../firebaseConfig';

export default function Agendamento() {
  const [instrumento, setInstrumento] = useState('');
  const [data, setData] = useState('');

  async function handleAgendar() {
    try {
      await addDoc(collection(db, "agendamentos"), {
        usuario: auth.currentUser?.email,
        instrumento,
        data,
        criadoEm: new Date()
      });

      Alert.alert("Sucesso", "Aula agendada!");
      setInstrumento('');
      setData('');
    } catch (error) {
      Alert.alert("Erro", "Não foi possível agendar.");
    }
  }

  return (
    <View style={{ flex:1, padding:20 }}>
      <Text style={{ fontSize:22, marginBottom:20 }}>Agendar Aula 🎵</Text>

      <TextInput
        placeholder="Instrumento (ex: Violão)"
        value={instrumento}
        onChangeText={setInstrumento}
        style={{ borderWidth:1, marginBottom:10, padding:8 }}
      />

      <TextInput
        placeholder="Data (ex: 20/02/2026)"
        value={data}
        onChangeText={setData}
        style={{ borderWidth:1, marginBottom:10, padding:8 }}
      />

      <Button title="Agendar" onPress={handleAgendar} />
    </View>
  );
}