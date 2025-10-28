import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Flashcard from "../../components/flashcard";
import type { FlashCards } from "../create-flashcard/create-flashcard-slice";

export default function Flashcards() {
  const [groups, setGroups] = useState<FlashCards[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("myCards");
    if (!stored) {
      setGroups([]);
      return;
    }
    try {
      const parsed = JSON.parse(stored) as unknown;
      if (Array.isArray(parsed)) {
        setGroups(parsed as FlashCards[]);
      } else {
        setGroups([]);
      }
    } catch {
      setGroups([]);
    }
  }, []);

  if (groups.length === 0) {
    return <div>No cards available</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {groups.map((g, idx) => {
        const groupImage = g.cards.find((c) => c.image)?.image;
        return (
          <Flashcard
            key={idx}
            groupName={g.groupName}
            groupDescription={g.description}
            groupImage={groupImage}
            cardCount={g.cards.length}
            onClick={() => navigate(`/flashcrad`, { state: g })}
          />
        );
      })}
    </div>
  );
}
