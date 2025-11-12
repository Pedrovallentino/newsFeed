import { News } from "../../entities/News";

export function filterNews(news: News[], title: string): News[] {
  const lowerTitle = title.toLowerCase();
  return news.filter(item =>
    item.title?.toLowerCase().includes(lowerTitle)
  );
}
