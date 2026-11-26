
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../theme';

type Props = {
  naslov: string;
  opis: string;
};

export default function KarticaObveznosti({ naslov, opis }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{naslov}</Text>
      <Text style={styles.description}>{opis}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    color: Colors.text,
    fontSize: 16,
  },
});
