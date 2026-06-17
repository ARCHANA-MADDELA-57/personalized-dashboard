import { useSelector } from "react-redux";
import Layout from "../components/Layout";
import ContentCard from "../components/ContentCard";

function Trending() {
  const news =
    useSelector((state) => state.news.data) || [];

  const selectedCategories =
    useSelector((state) => state.preferences.categories) || [];

  const activeCategory =
    selectedCategories[0] || "technology";
    

  // ✅ CASE 1: grouped data OR CASE 2: flat data
  const filteredNews = Array.isArray(news[0]?.articles)
    ? news.find((section) => section.category === activeCategory)?.articles || []
    : news.filter((item) => item.category === activeCategory);

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">
        Trending - {activeCategory}
      </h1>

      {filteredNews.length === 0 ? (
        <div className="text-center">
          No Trending Content Available
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {filteredNews.slice(0, 6).map((item) => (
            <ContentCard
              key={item.url || item.id}
              id={item.url || item.id}
              title={item.title}
              image={item.urlToImage}
              description={item.description}
            />
          ))}
        </div>
      )}
    </Layout>
  );
}

export default Trending;