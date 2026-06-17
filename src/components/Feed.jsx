import { useState, useEffect } from "react";

import { useSelector } from "react-redux";

import InfiniteScroll from "react-infinite-scroll-component";

import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import ContentCard from "./ContentCard";
import CardSkeleton from "./CardSkeleton";

function Feed() {
  const news = useSelector((state) => state.news.data) || [];

  const movies = useSelector((state) => state.movies.data) || [];

  const social = useSelector((state) => state.social.data) || [];

  const loading = useSelector((state) => state.news.loading);

  const error = useSelector((state) => state.news.error);

  const query = useSelector((state) => state.search.query);

  const filteredNews = news.filter((item) =>
    item.title?.toLowerCase().includes(query.toLowerCase())
  );

  const filteredMovies = movies.filter((movie) =>
    movie.name?.toLowerCase().includes(query.toLowerCase())
  );

  const filteredSocial = social.filter(
    (post) =>
      post.user.toLowerCase().includes(query.toLowerCase()) ||
      post.post.toLowerCase().includes(query.toLowerCase())
  );

  const combinedData = [
    ...filteredNews.map((item) => ({
      id: `news-${item.url}`,
      title: item.title,
      image: item.urlToImage,
      description: item.description,
    })),

    ...filteredMovies.map((movie) => ({
      id: `movie-${movie.id}`,
      title: movie.name,
      image: movie.image?.medium,
      description: movie.summary,
    })),

    ...filteredSocial.map((post) => ({
      id: `social-${post.id}`,
      title: `👤 ${post.user}`,
      image: null,
      description: post.post,
    })),
  ];

  const [items, setItems] = useState([]);

  const [visibleItems, setVisibleItems] = useState(12);

  useEffect(() => {
    setItems(combinedData);
    setVisibleItems(12);
  }, [news, movies, social, query]);

  const loadMore = () => {
    setTimeout(() => {
      setVisibleItems((prev) => prev + 12);
    }, 500);
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reordered = [...items];

    const [removed] = reordered.splice(result.source.index, 1);

    reordered.splice(result.destination.index, 0, removed);

    setItems(reordered);
  };

  // Error State
  if (error) {
    return (
      <div className="text-center py-20">
        <h2 className="text-red-500 text-3xl font-bold">
          Failed To Load Content
        </h2>

        <p className="text-gray-500 mt-3">Please try again later.</p>
      </div>
    );
  }

  // Loading State
  if (loading) {
    return (
      <div
        className="
      grid
      grid-cols-1
      sm:grid-cols-2
      xl:grid-cols-3
      gap-6
      "
      >
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  // Empty State
  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold">No Results Found 🔍</h2>

        <p className="text-gray-500 mt-3">Try another search term.</p>
      </div>
    );
  }

  return (
    <InfiniteScroll
      dataLength={Math.min(visibleItems, items.length)}
      next={loadMore}
      hasMore={visibleItems < items.length}
      loader={<h4 className="text-center mt-5">Loading More...</h4>}
    >
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="feed">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="grid md:grid-cols-3 gap-6"
            >
              {items.slice(0, visibleItems).map((item, index) => (
                <Draggable key={item.id} draggableId={item.id} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                    >
                      <ContentCard
                        id={item.id}
                        title={item.title}
                        image={item.image}
                        description={item.description}
                      />
                    </div>
                  )}
                </Draggable>
              ))}

              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </InfiniteScroll>
  );
}

export default Feed;
