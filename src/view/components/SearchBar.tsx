import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";

type Props = {
  onSearch: (query: string) => void;
};

export function SearchBar({ onSearch }: Props) {
  const [query, setQuery] = useState("");

  function handleChange(text: string) {
    setQuery(text);
    onSearch(text);
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Pesquisar notícias..."
        value={query}
        onChangeText={handleChange}
        style={styles.input}
        placeholderTextColor="#888"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: "#f0f0f0",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
});
