import React from "react";
import {
  FlatList,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { News } from "../../model/entities/News";
import { NewsItem } from "./NewsItem";
import { router } from "expo-router"; // Necessário para navegação
import { Ionicons } from "@expo/vector-icons"; // Para o ícone

type Props = {
  news: News[];
  loading: boolean;
  error: string | null;
};

export function NewsList({ news, loading, error }: Props) {
  // Função de navegação para a tela de detalhes (será implementada no Home.tsx)
  const navigateToDetail = (item: News) => {
    // Em uma aplicação real, você usaria router.push() com os detalhes da notícia
    console.log("Navegar para detalhes da notícia:", item.title); // router.push({ pathname: "article-detail", params: { newsData: JSON.stringify(item) } });
  }; // Exibir indicador de carregamento

  if (loading) {
    return (
      <View style={styles.center}>
                <ActivityIndicator size="large" color="#007bff" />       {" "}
        <Text style={styles.loadingText}>Carregando notícias...</Text>     {" "}
      </View>
    );
  } // Tratar erros de rede (exibir mensagem amigável)

  if (error) {
    return (
      <View style={styles.center}>
                <Ionicons name="alert-circle-outline" size={40} color="red" /> 
              <Text style={styles.error}>{error}</Text>     {" "}
      </View>
    );
  } // Tela de "Nenhum resultado encontrado" (conforme wireframe)

  if (news.length === 0) {
    return (
      <View style={styles.center}>
               {" "}
        <Ionicons
          name="search"
          size={60}
          color="#666"
          style={{ marginBottom: 15 }}
        />
               {" "}
        <Text style={styles.emptyTitle}>Nenhum resultado encontrado</Text>     
         {" "}
        <Text style={styles.emptySubText}>
          Tente ajustar sua busca para encontrar o que procura.
        </Text>
             {" "}
      </View>
    );
  }

  return (
    <FlatList
      data={news}
      keyExtractor={(item, index) => item.url || index.toString()} // Usar URL como chave
      renderItem={({ item }) => (
        <NewsItem item={item} onPress={navigateToDetail} />
      )}
      contentContainerStyle={styles.listContent}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 20,
    paddingTop: 5,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#007bff",
  },
  error: {
    color: "red",
    marginTop: 10,
    fontSize: 16,
    textAlign: "center",
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  emptySubText: {
    color: "#666",
    textAlign: "center",
    paddingHorizontal: 20,
  },
});
