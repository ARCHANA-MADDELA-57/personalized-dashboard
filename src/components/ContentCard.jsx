import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import toast from "react-hot-toast";

import { useDispatch, useSelector } from "react-redux";

import { useState } from "react";

import { toggleFavorite } from "../redux/slices/favoritesSlice";
import ContentModal from "./ContentModal";

function ContentCard({ id, title, image, description }) {
  const dispatch = useDispatch();

  const [open, setOpen] = useState(false);

  const darkMode = useSelector((state) => state.theme.darkMode);

  const favorites = useSelector((state) => state.favorites) || [];

  const isFavorite = favorites.some((item) => item.id === id);

  const fallbackImage =
  "https://placehold.co/600x400?text=No+Image";

  const handleFavorite = () => {
    const exists = favorites.some((item) => item.id === id);

    dispatch(
      toggleFavorite({
        id,
        title,
        image,
        description,
      })
    );

    if (exists) {
      toast.success("Removed from Favorites ❤️");
    } else {
      toast.success("Added to Favorites ❤️");
    }
  };

  return (
    <>
      <motion.div
        whileHover={{
          scale: 1.03,
        }}
        className={`rounded-xl shadow-md overflow-hidden flex flex-col h-[500px] ${
          darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <div className="relative">
          <img
            src={image || fallbackImage}
            alt={title}
            className="h-40 sm:h-48 w-full object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = fallbackImage;
            }}
          />

          <button
            onClick={handleFavorite}
            className="absolute top-3 right-3 bg-black p-2 rounded-full"
          >
            <FaHeart
              size={20}
              className={isFavorite ? "text-red-500" : "text-white"}
            />
          </button>
        </div>

        <div className="p-4 flex flex-col flex-1">
          <h2 className="font-bold text-lg mb-3 line-clamp-2">{title}</h2>

          <div
            className="text-sm line-clamp-4 flex-1"
            dangerouslySetInnerHTML={{
              __html: description || "No Description",
            }}
          />

          <button
            onClick={() => setOpen(true)}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Read More
          </button>
        </div>
      </motion.div>

      <ContentModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={title}
        image={image}
        description={description}
      />
    </>
  );
}

export default ContentCard;
