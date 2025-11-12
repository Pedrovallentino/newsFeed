import { useEffect, useState } from "react";
import { News } from "../model/entities/News";
import { NewsService } from "../model/services/news/newsService";
import { filterNews } from "../model/services/news/newsSearch";

export function useNewsViewModel() {
  const [allNews, setAllNews] = useState<News[]>([]); // Adicionado para manter todas as notícias
  const [filteredNews, setFilteredNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null); // Função para carregar notícias iniciais

  async function loadNews() {
    try {
      setLoading(true);
      setError(null);
      const newsFromApi = await NewsService.getNews();
      setAllNews(newsFromApi);
      setFilteredNews(newsFromApi); // Inicializa com todas as notícias
    } catch (err: any) {
      // Tratamento de erro de rede/API amigável
      setError(err.message || "Erro ao carregar notícias.");
      setAllNews([]);
      setFilteredNews([]);
    } finally {
      setLoading(false);
    }
  } // Função para buscar/filtrar notícias localmente

  async function searchNews(query: string) {
    // Implementação local: Filtra no array de notícias já carregado
    if (!query) {
      setFilteredNews(allNews);
      return;
    }
    const filtered = filterNews(allNews, query);
    setFilteredNews(filtered);
  }

  useEffect(() => {
    loadNews();
  }, []);

  return { news: filteredNews, loading, error, searchNews, loadNews };
}
