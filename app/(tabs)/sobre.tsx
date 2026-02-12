import { View, Text, StyleSheet, Button } from 'react-native';
import { signOut } from "firebase/auth";
import { auth } from '../../firebaseConfig';
import { useRouter } from 'expo-router';

export default function Sobre() {
  const router = useRouter();

  async function handleLogout() {
    await signOut(auth);
    router.replace('/login');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escola de Música 🎸</Text>
      <Text style={styles.text}>
        Nossa escola oferece aulas de violão, guitarra, piano, bateria e canto.
        Professores qualificados e ambiente moderno para seu aprendizado.
      </Text>

      <Button title="Sair" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, justifyContent:'center' },
  title: { fontSize:24, fontWeight:'bold', marginBottom:15 },
  text: { fontSize:16, marginBottom:20 }
});