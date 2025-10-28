export default function Flashcard({
  groupName,
  groupImage,
  groupDescription,
  cardCount,
  onClick,
}: {
  groupName: string;
  groupImage?: string;
  groupDescription?: string;
  cardCount?: number;
  onClick?: () => void;
}) {
  const imageSrc = groupImage || "/placeholder.svg";

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm bg-white hover:shadow-md transition-shadow">
      <img
        src={imageSrc}
        alt={groupName || "Flashcard group"}
        className="h-40 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{groupName}</h3>
        {groupDescription && (
          <p className="mt-1 text-sm text-gray-600">{groupDescription}</p>
        )}
      </div>

      <div className="flex items-center justify-between p-4 border-t border-gray-100">
        <span className="text-sm text-gray-600">{cardCount ?? 0} cards</span>
        <button
          className="px-3 py-1.5 text-sm rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50"
          onClick={onClick}
        >
          View
        </button>
      </div>
    </div>
  );
}
