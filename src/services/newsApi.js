import axios from "axios";

const NEWS_KEY =
  import.meta.env.VITE_NEWS_API_KEY;

export const fetchNewsAPI =
  async (categories) => {
    if (
      !Array.isArray(categories)
    ) {
      return [];
    }

    try {
      const requests =
        categories.map(
          (category) =>
            axios.get(
              `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${NEWS_KEY}`
            )
        );

      const responses =
        await Promise.all(
          requests
        );

      let articles = [];

      responses.forEach(
        (response) => {
          articles = [
            ...articles,
            ...response.data
              .articles,
          ];
        }
      );

      return articles;
    } catch (error) {
      console.error(
        "News API Error:",
        error
      );

      throw error;
    }
  };