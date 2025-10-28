import { useLocation, useNavigate } from "react-router";

export default function ViewFlashcards() {
  const navigate = useNavigate();
  const location = useLocation();
  const { state } = location; // Destructure the state object

  // Now you can access your data
  const { groupName, description, cards } = state;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{groupName}</h1>
          {description && <p className="text-gray-600">{description}</p>}
        </div>
        <button
          className="px-4 py-2 border rounded bg-white"
          onClick={() => navigate(-1)}
        >
          Return
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map(
          (
            c: { term: string; defination: string; image?: string },
            i: number
          ) => (
            <div key={i} className="bg-white rounded border p-4 flex gap-4">
              {c.image && (
                <img
                  src={c.image}
                  alt="card"
                  className="w-24 h-24 object-cover"
                />
              )}
              <div>
                <div className="font-medium">{c.term || "(No term)"}</div>
                <div className="text-sm text-gray-700 whitespace-pre-wrap">
                  {c.defination || "(No definition)"}
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
