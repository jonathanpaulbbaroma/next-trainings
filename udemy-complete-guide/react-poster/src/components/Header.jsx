export default function Header({ setIsModalOpen }) {
  return (
    <div className="flex flex-row border-b border-gray-300 mt-10 pb-0 items-end">
      <div className="w-1/2 pb-2">
        <h2 className="text-2xl font-bold text-gray-800">Latest Posts</h2>
      </div>
      <div className="w-1/2 pb-3">
        <div className="flex flex-col justify-center items-end">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg shadow-md transition"
          >
            Add New Post
          </button>
        </div>
      </div>
    </div>
  );
}
