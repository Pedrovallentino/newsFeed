import axios from "axios";
import { News } from "../../entities/News";

// ATENÇÃO: Substitua 'SUA_API_KEY' pela chave obtida no News API.
const API_KEY = "58bf653905a6452cbe144ba4b67e4041";
const BASE_URL = "https://newsapi.org/v2/everything";

export class NewsService {
  static async getNews(): Promise<News[]> {
    try {
      const response = await axios.get(`${BASE_URL}`, {
        params: {
          q: "react native", // Exemplo de busca inicial
          language: "pt", // Notícias em Português
          apiKey: API_KEY,
          pageSize: 20,
        },
      }); // A API retorna a lista de notícias na propriedade 'articles'

      return response.data.articles.map((article: any) => ({
        author: article.author,
        title: article.title,
        description: article.description,
        url: article.url,
        urlToImage: article.urlToImage,
        publishedAt: article.publishedAt,
        content: article.content,
        source: article.source,
      }));
    } catch (error) {
      console.error("Erro ao buscar notícias na API:", error);
      throw new Error(
        "Não foi possível conectar ao servidor de notícias. Verifique sua conexão ou a chave API."
      );
    }
  }
}
