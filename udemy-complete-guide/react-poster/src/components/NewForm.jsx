import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function NewForm({
  allPosts,
  setAllPosts,
  isOpen,
  onClose,
  //setIsModalOpen,
}) {
  const [input, setInput] = useState({
    title: "",
    description: "",
  });
  function handleSubmit(e) {
    e.preventDefault();
    setAllPosts([...allPosts, input]);
    setInput({
      title: "",
      description: "",
    });
    //setIsModalOpen(false);
  }
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-white rounded-xl shadow-xl p-6 w-96 relative"
          >
            <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
              <div className="w-4xl bg-white rounded-xl shadow-xl p-6 relative">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-3 right-3 bg-black text-white rounded-full w-7 h-7 flex items-center justify-center hover:bg-gray-800 transition"
                >
                  ✖
                </button>
                <form className="mx-auto p-6 bg-[#6233b9] rounded-md shadow-[0_2px_8px_rgba(0,0,0,0.2)]">
                  <p>
                    <label
                      htmlFor="title"
                      className="block mb-[0.05rem] text-[#eabbfb] font-bold"
                    >
                      Title:
                    </label>
                    <input
                      type="text"
                      id="title"
                      value={input.title}
                      className="text-slate-100 w-full p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
                      required
                      onChange={(e) => {
                        setInput({ ...input, title: e.target.value });
                      }}
                    />
                  </p>
                  <p>
                    <label
                      htmlFor="description"
                      className="block mb-[0.05rem] text-[#eabbfb] font-bold"
                    >
                      Description
                    </label>
                    <textarea
                      id="description"
                      rows="4"
                      className="text-slate-100 w-full p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
                      required
                      onChange={(e) => {
                        setInput({ ...input, description: e.target.value });
                      }}
                      value={input.description}
                    />
                  </p>
                  <button
                    type="submit"
                    className="mt-4 bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
                    onClick={handleSubmit}
                  >
                    Add Post
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
