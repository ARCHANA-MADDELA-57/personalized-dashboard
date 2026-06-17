import { motion } from "framer-motion";

function ContentModal({
  isOpen,
  onClose,
  title,
  image,
  description,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4">
      <motion.div
        initial={{
          scale: 0.8,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        className="bg-white dark:bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="p-5">
          <button
            onClick={onClose}
            className="float-right text-xl font-bold"
          >
            ✖
          </button>

          <h2 className="text-2xl font-bold mb-4">
            {title}
          </h2>

          {image && (
            <img
              src={image}
              alt={title}
              className="w-full h-72 object-cover rounded-lg mb-4"
            />
          )}

          <div
            dangerouslySetInnerHTML={{
              __html:
                description ||
                "No Description",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}

export default ContentModal;