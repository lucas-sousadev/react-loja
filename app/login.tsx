import { View, Text, TextInput, Button, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebaseConfig';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  async function handleLogin() {
    try {
      await signInWithEmailAndPassword(auth, email, senha);
      router.replace('/(tabs)/sobre');
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  }

  return (
    <View style={{ flex:1, justifyContent:'center', padding:20 }}>
      <Text style={{ fontSize:22, marginBottom:20 }}>Login 🎸</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth:1, marginBottom:10, padding:8 }}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
        style={{ borderWidth:1, marginBottom:10, padding:8 }}
      />

      <Button title="Entrar" onPress={handleLogin} />
      <Button title="Criar conta" onPress={() => router.push('/cadastro')} />
    </View>
  );
}