import { useMemo } from "react";
import { useNavigate, useParams } from "react-router";
import type { FlashCards } from "../create-flashcard/create-flashcard-slice";

export default function ViewFlashcards() {
  const navigate = useNavigate();
  const { groupIndex } = useParams<{ groupIndex: string }>();

  const group = useMemo(() => {
    const stored = localStorage.getItem("myCards");
    if (!stored) return null;
    try {
      const parsed = JSON.parse(stored) as unknown;
      if (!Array.isArray(parsed)) return null;
      const idx = Number(groupIndex);
      if (Number.isNaN(idx) || idx < 0 || idx >= parsed.length) return null;
      return parsed[idx] as FlashCards;
    } catch {
      return null;
    }
  }, [groupIndex]);

  if (!group) {
    return (
      <div className="flex flex-col gap-4">
        <div>Flashcard group not found.</div>
        <button
          className="px-4 py-2 w-max border rounded bg-white"
          onClick={() => navigate("/flashcrads")}
        >
          Back to My Flashcards
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{group.groupName}</h1>
          {group.description && (
            <p className="text-gray-600">{group.description}</p>
          )}
        </div>
        <button
          className="px-4 py-2 border rounded bg-white"
          onClick={() => navigate(-1)}
        >
          Return
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {group.cards.map((c, i) => (
          <div key={i} className="bg-white rounded border p-4 flex gap-4">
            {c.image && (
              <img src={c.image} alt="card" className="w-24 h-24 object-cover" />
            )}
            <div>
              <div className="font-medium">{c.term || "(No term)"}</div>
              <div className="text-sm text-gray-700 whitespace-pre-wrap">
                {c.defination || "(No definition)"}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
