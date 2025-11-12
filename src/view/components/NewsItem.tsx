import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { News } from "../../model/entities/News";

type Props = {
  item: News;
  onPress: (item: News) => void; // Adicionado para a navegação de detalhes
};

const { width } = Dimensions.get("window");
const IMAGE_WIDTH = width - 40;

export function NewsItem({ item, onPress }: Props) {
  return (
    <TouchableOpacity onPress={() => onPress(item)} style={styles.card}>
           {" "}
      {item.urlToImage ? (
        <Image
          source={{ uri: item.urlToImage }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.imagePlaceholder}>
                    <Text style={styles.placeholderText}>Sem Imagem</Text>     
           {" "}
        </View>
      )}
           {" "}
      <View style={styles.content}>
                <Text style={styles.source}>Fonte: {item.source.name}</Text>   
            <Text style={styles.title}>{item.title}</Text>       {" "}
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
             {" "}
      </View>
         {" "}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginVertical: 8,
    marginHorizontal: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 180,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  imagePlaceholder: {
    width: "100%",
    height: 180,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  placeholderText: {
    color: "#666",
    fontSize: 16,
  },
  content: {
    padding: 15,
  },
  source: {
    fontSize: 12,
    color: "#007bff",
    marginBottom: 5,
    fontWeight: "500",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: "#555",
  },
});
