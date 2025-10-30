export default function Help() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <h1 className="text-4xl font-bold selection:bg-amber-300 selection:text-blue-400">
        Hello Trickster!
      </h1>
      <button
        type="button"
        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
      >
        Click Me
      </button>
    </div>
  );
}
