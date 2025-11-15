import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-5">Korean Words App</h1>

      <Link
        to="/flashcards"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg text-xl"
      >
        Flashcards
      </Link>
    </div>
  );
}
