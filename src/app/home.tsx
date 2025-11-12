import React from "react";
import { View, StyleSheet } from "react-native";
import { useNewsViewModel } from "../viewmodel/newsViewModel";
import { SearchBar } from "../view/components/SearchBar";
import { NewsList } from "../view/components/NewsList";

export default function Home() {
  const { news, loading, error, searchNews } = useNewsViewModel();

  return (
    <View style={styles.container}>
          {" "}
      {/* A View chama a ação (searchNews) do ViewModel e passa para o componente SearchBar */}
            <SearchBar onSearch={searchNews} />     {" "}
      {/* A View apenas renderiza os dados (news, loading, error) do ViewModel */}
            <NewsList news={news} loading={loading} error={error} />   {" "}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
});
