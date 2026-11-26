
import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import KarticaObveznosti from '../components/kartica-obveznosti';
import { Colors } from '../theme';

export default function HomeScreen() {
  const [stevilo, setStevilo] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ŠolskiPlaner</Text>

      <Text style={styles.subtitle}>
        Organiziraj svoje šolske obveznosti.
      </Text>

      <KarticaObveznosti
        naslov="Moje obveznosti"
        opis={'Trenutno število obveznosti: ' + stevilo}
      />

      <Pressable
        style={styles.button}
        onPress={() => setStevilo(stevilo + 1)}
      >
        <Text style={styles.buttonText}>Dodaj obveznost</Text>
      </Pressable>

      <Link href="/obveznosti" style={styles.link}>
        Odpri moje obveznosti
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 25,
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text,
    marginBottom: 30,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: Colors.white,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  link: {
    color: Colors.primary,
    textAlign: 'center',
    marginTop: 25,
    fontSize: 16,
  },
});
