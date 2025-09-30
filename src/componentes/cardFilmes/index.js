import React from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import styles from './style';
import { useNavigation } from '@react-navigation/native';

export default function CardMovies({ titulo, imagem, id, sinopse, nota }) {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.containerJogos}
      onPress={() =>
        navigation.navigate('Detalhes', {
          titulo,
          id,
          imagem,
          sinopse,
          nota,
        })
      }
    >
      <Image
  source={{ uri: imagem }}
  style={styles.medium}
  resizeMode="cover"
/>
      <Text style={styles.nome}>{titulo}</Text>
      <Text style={styles.textNota}>{nota}</Text>
    </TouchableOpacity>
  );
}
