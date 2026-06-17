import axios from "axios";

export const fetchNewsAPI = async (categories) => {
  if (!Array.isArray(categories)) return [];

  const requests = categories.map((category) =>
    axios.get(`http://localhost:5000/api/news?category=${category}`)
  );

  const responses = await Promise.all(requests);

  // ✅ IMPORTANT: keep category separate
  return responses.map((res, index) => ({
    category: categories[index],
    articles: res.data.articles,
  }));
};