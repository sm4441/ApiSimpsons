import React, { useState, useEffect } from 'react';
import { StyleSheet, View, FlatList, Text } from 'react-native';
import CardMovies from '../../componentes/cardFilmes';

export default function Home() {
  const [personagens, setPersonagens] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function buscarPersonagens() {
      try {
        const response = await fetch('https://thesimpsonsapi.com/api/characters');
        const data = await response.json();
        console.log('Dados recebidos:', data);
  
        if (data && Array.isArray(data.results)) {
          setPersonagens(data.results); // ← Aqui está a chave correta
        } else {
          console.warn('Formato de dados inesperado:', data);
        }
      } catch (error) {
        console.error('Erro ao buscar personagens:', error);
      } finally {
        setCarregando(false);
      }
    }
  
    buscarPersonagens();
  }, []);
  

  return (
    <View style={styles.container}>
      <Text style={styles.tituloLista}>Personagens dos Simpsons</Text>

      {carregando ? (
        <Text style={styles.textoErro}>Carregando...</Text>
      ) : personagens.length === 0 ? (
        <Text style={styles.textoErro}>Nenhum personagem encontrado.</Text>
      ) : (
        <FlatList
          data={personagens}
          horizontal
          keyExtractor={(item, index) => item.id?.toString() || item.name || index.toString()}
          renderItem={({ item }) => (
            <CardMovies
              titulo={item.name}
              sinopse={item.about}
              imagem={item.imageUrl}
              id={item.id}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A52A2A',
    alignItems: 'center',
    paddingTop: 40,
  },
  tituloLista: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  textoErro: {
    color: '#fff',
    fontSize: 16,
  },
});
