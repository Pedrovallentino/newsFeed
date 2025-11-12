export type News = {
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null; // Adicionado para a imagem
  publishedAt: string;
  content: string | null;
  source: {
    id: string | null;
    name: string; // Adicionado para a fonte
  };
};
