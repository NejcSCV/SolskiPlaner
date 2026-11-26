
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../theme';

export default function ObveznostiScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Moje obveznosti</Text>

      <Text style={styles.text}>
        Tukaj bodo prikazane tvoje šolske obveznosti.
      </Text>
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
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 15,
  },
  text: {
    fontSize: 16,
    color: Colors.text,
  },
});
