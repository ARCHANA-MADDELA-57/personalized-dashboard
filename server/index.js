import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); // ✅ IMPORTANT FIX

const app = express();
app.use(cors());

app.get("/api/news", async (req, res) => {
  try {
    const { category } = req.query;

    if (!category) {
      return res.status(400).json({
        error: "Category required",
      });
    }

    const response = await axios.get(
      "https://newsapi.org/v2/top-headlines",
      {
        params: {
          country: "us",
          category,
          apiKey: process.env.VITE_NEWS_API_KEY, // ✅ now works
        },
      }
    );

    return res.json({
      articles: response.data.articles,
    });
  } catch (err) {
    console.error("Backend Error:", err.response?.data || err.message);

    return res.status(500).json({
      error: "Failed to fetch news from API",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});