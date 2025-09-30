import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Detalhes({ route }) {
  const { titulo, imagem, sinopse } = route.params;

  return (
    <View style={styles.container}>
      <Image style={styles.imagem} source={{ uri: imagem }} />
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.sinopse}>{sinopse}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF3E0',
    alignItems: 'center',
    padding: 20,
  },
  imagem: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginVertical: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  sinopse: {
    fontSize: 16,
    textAlign: 'center',
    color: '#444',
  },
});
