import { useState } from "react";
import Post from "./Post";
import NewForm from "./NewForm";
import Header from "./Header";
import { posts } from "./PostData";
//const postData  = posts;
function PostList() {
  const [AllPosts, setAllPosts] = useState(posts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-center text-3xl mb-5">Vite + React Poster</h1>

      <NewForm
        allPosts={AllPosts}
        setAllPosts={setAllPosts}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        //setIsModalOpen={setIsModalOpen}
      />
      <Header setIsModalOpen={setIsModalOpen} />

      <ul className="flex flex-wrap gap-6 max-w-6xl mx-auto p-6">
        {AllPosts.map((post) => (
          <Post
            key={post.id}
            title={post.title}
            description={post.description}
            setIsModalOpen={setIsModalOpen}
          />
        ))}
      </ul>
    </div>
  );
}
export default PostList;
