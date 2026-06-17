import { useSelector } from "react-redux";

import Layout from "../components/Layout";
import ContentCard from "../components/ContentCard";

function Trending() {
  const news =
    useSelector(
      (state) => state.news.data
    ) || [];

  const movies =
    useSelector(
      (state) => state.movies.data
    ) || [];

  const trendingContent = [
    ...news.slice(0, 6).map(
      (item, index) => ({
        id: `news-${index}`,
        title: item.title,
        image: item.urlToImage,
        description:
          item.description,
      })
    ),

    ...movies.slice(0, 6).map(
      (movie) => ({
        id: `movie-${movie.id}`,
        title: movie.name,
        image:
          movie.image?.medium,
        description:
          movie.summary,
      })
    ),
  ];

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">
        Trending
      </h1>

      {trendingContent.length ===
      0 ? (
        <div className="text-center">
          No Trending Content
          Available
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {trendingContent.map(
            (item) => (
              <ContentCard
                key={item.id}
                id={item.id}
                title={item.title}
                image={item.image}
                description={
                  item.description
                }
              />
            )
          )}
        </div>
      )}
    </Layout>
  );
}

export default Trending;