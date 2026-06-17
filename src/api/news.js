import axios from "axios";

export default async function handler(req, res) {
  try {
    const { category } = req.query;

    const response = await axios.get(
      "https://newsapi.org/v2/top-headlines",
      {
        params: {
          country: "us",
          category,
          apiKey: process.env.VITE_NEWS_API_KEY,
        },
      }
    );

    return res.status(200).json({
      articles: response.data.articles,
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to fetch news",
    });
  }
}