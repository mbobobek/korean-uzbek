import { useEffect, useState } from "react";

export default function Flashcards() {
  const [words, setWords] = useState([]);
  const [current, setCurrent] = useState(0);
  const [showUz, setShowUz] = useState(false);

  // JSON yuklash
  useEffect(() => {
    fetch("/data/words-1A.json")
      .then((res) => res.json())
      .then((data) => setWords(data))
      .catch((err) => console.error("JSON xatolik:", err));
  }, []);

  const nextCard = () => {
    setShowUz(false);
    setCurrent((prev) => (prev + 1) % words.length);
  };

  const prevCard = () => {
    setShowUz(false);
    setCurrent((prev) => (prev - 1 + words.length) % words.length);
  };

  const shuffleCards = () => {
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    setWords(shuffled);
    setCurrent(0);
    setShowUz(false);
  };

  if (words.length === 0) {
    return <p className="text-center text-xl p-10">Yuklanmoqda...</p>;
  }

  const w = words[current];

  return (
    <div className="p-6 flex flex-col items-center">

      <h1 className="text-3xl font-bold mb-6">Flashcards – 1A</h1>

      {/* CARD */}
      <div
        onClick={() => setShowUz(!showUz)}
        className="w-80 h-48 bg-white shadow-lg rounded-xl flex items-center justify-center 
                   text-3xl font-bold cursor-pointer border border-gray-200 transition-all"
      >
        {showUz ? w.uz : w.kr}
      </div>

      <p className="mt-3 text-gray-600">{current + 1} / {words.length}</p>

      {/* BUTTONS */}
      <div className="flex gap-4 mt-5">
        <button className="px-4 py-2 bg-gray-300 rounded-lg" onClick={prevCard}>
          ◀ Oldingi
        </button>

        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg" onClick={nextCard}>
          Keyingi ▶
        </button>
      </div>

      {/* SHUFFLE */}
      <button
        className="mt-5 px-4 py-2 bg-green-500 text-white rounded-lg"
        onClick={shuffleCards}
      >
        🔀 Aralashtirish
      </button>

      {/* AUDIO BO‘LSA – PLAYER */}
      {w.audio && (
        <audio controls className="mt-6">
          <source src={w.audio} type="audio/mp3" />
        </audio>
      )}
    </div>
  );
}
