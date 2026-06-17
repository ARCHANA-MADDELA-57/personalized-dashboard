import { useSelector } from "react-redux";

import Layout from "../components/Layout";
import ContentCard from "../components/ContentCard";

function Favorites() {
  const favorites =
    useSelector(
      (state) => state.favorites
    ) || [];

  const darkMode = useSelector(
    (state) => state.theme.darkMode
  );

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">
        Favorites
      </h1>

      {favorites.length === 0 ? (
        <div
          className={`p-10 rounded-lg text-center ${
            darkMode
              ? "bg-gray-800 text-white"
              : "bg-white"
          }`}
        >
          <h2 className="text-xl">
            No Favorites Yet ❤️
          </h2>

          <p className="mt-2">
            Start adding news and
            movies to your favorites.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {favorites.map((item) => (
            <ContentCard
              key={item.id}
              id={item.id}
              title={item.title}
              image={item.image}
              description={
                item.description
              }
            />
          ))}
        </div>
      )}
    </Layout>
  );
}

export default Favorites;