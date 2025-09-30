import { View, Text } from "react-native-web";
import { useRoute } from "@react-navigation/native";
import {useEffect, useState} from 'react'
import Pesquisa from "../../componentes/pesquisa";

export default function PesquisaFilmes(){
   

    const [filmes, setFilmes] = useState(['']);
    useEffect(()=>
        async function buscaFilmes() {
            const url = `https://api.themoviedb.org/3/search/movie?query=${route.params.Pesquisa}&include_adult=false&language=pt-BR&page=1`;
            const options = {
            method: 'GET',
            headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MDE1YjczMTBjZmI3NTFmOTdhYWFjNjlmZDI2ZGFhNiIsIm5iZiI6MTc1NTAyMTU2Ny4xMjYwMDAyLCJzdWIiOiI2ODliODBmZmI0Njc5ZDQzOTMxYTMyOTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.RW8QpCYzq7VeUfG6uoRI8IzufbY9VHRcipUd4oCoOvw'
  }
};
       const response = await fetch(url,options)
       const data = await response.json()
       console.log(data.results)   
        }
    ), []

    const route = useRoute(); 
    return( 
    <View> 
         <Text> {route.params.Pesquisa} </Text>
    </View>
)
}