import PostList from "./PostList";
function Post( post ) {
  return (
    <>
      <li
        key={post.id}
        className="flex-1 min-w-[300px] max-w-[32%] bg-gray-100 shadow-lg rounded-2xl p-5 hover:shadow-xl transition-shadow"
      >
        <h3 className="text-xl font-semibold mb-2 text-gray-800">
          {post.title}
        </h3>
        <p className="text-gray-600">{post.description}</p>
      </li>
    </>
  );
}

export default Post;
