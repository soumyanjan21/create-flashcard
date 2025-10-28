import { useEffect, useRef, useState } from "react";
import DisplayImage from "./display-image";
import { useDispatch } from "react-redux";
import { editCard } from "../pages/create-flashcard/create-flashcard-slice";
import { toBase64 } from "../utils/toBase64";

export default function Card({
  card,
  index,
}: {
  card: {
    term: string;
    defination: string;
    image?: string;
  };
  index: number;
}) {
  const fileInputRef = useRef(null);
  const dispatch = useDispatch();
  const handleButtonClick = () => {
    (fileInputRef.current! as HTMLInputElement).click();
  };
  const [touchedTerm, setTouchedTerm] = useState(false);
  const [touchedDefination, setTouchedDefination] = useState(false);
  const termRef = useRef<null | HTMLInputElement>(null);
  const definationRef = useRef<null | HTMLInputElement>(null);

  useEffect(() => {
    termRef.current?.addEventListener("focus", () => {
      setTouchedTerm(true);
    });
    definationRef.current?.addEventListener("focus", () => {
      setTouchedDefination(true);
    });
  }, []);

  const handleTermChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(
      editCard({
        index: index,
        field: "term",
        value: e.target.value,
      })
    );
  };

  const handleDefinationChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    dispatch(
      editCard({
        index: index,
        field: "defination",
        value: e.target.value,
      })
    );
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = await toBase64(event.target.files?.[0] || new File([], ""));
    const fileType = event.target.files?.[0]?.name.split(".").pop() || "";
    console.log("fileType", fileType);

    const base64String =
      fileType === "svg"
        ? `data:image/svg+xml;base64,${file}`
        : `data:image/*;base64,${file}`;
    dispatch(
      editCard({
        index: index,
        field: "image",
        value: base64String,
      })
    );
  };

  return (
    <div className="flex flex-row gap-2 items-start">
      <div className="rounded-full bg-teal-200 text-black w-10 h-10 flex justify-center items-center">
        {index + 1}
      </div>
      <div className="flex flex-col gap-1">
        <span>
          Enter term<sup>*</sup>
        </span>
        <input
          className="border-2 rounded-sm px-2 py-1"
          value={card.term}
          type="text"
          onChange={handleTermChange}
        ></input>
        {card.term === "" && touchedTerm && (
          <span className="text-red-600">This field is required</span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <span>
          Enter Defination<sup>*</sup>
        </span>
        <textarea
          className="border-2 rounded-sm px-2 py-1"
          value={card.defination}
          onChange={handleDefinationChange}
        ></textarea>
        {card.defination === "" && touchedDefination && (
          <span className="text-red-600">This field is required</span>
        )}
      </div>
      <input
        type="file"
        accept="image/svg+xml, image/jpeg"
        ref={fileInputRef}
        className="hidden"
        onChange={handleFileChange}
      />
      {card.image && (
        <DisplayImage
          src={card.image}
          index={index}
          handleEdit={handleButtonClick}
        />
      )}
      {!card.image && (
        <button
          className="px-4 py-2 border-2 rounded-sm mt-[1.7rem]"
          onClick={handleButtonClick}
        >
          Select Image
        </button>
      )}
    </div>
  );
}
