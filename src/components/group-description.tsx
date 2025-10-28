import { useDispatch, useSelector } from "react-redux";
import {
  ChangeDescription,
  ChangeGroupName,
  type FlashCards,
} from "../pages/create-flashcard/create-flashcard-slice";
import { useEffect, useRef, useState } from "react";

export default function GroupDescription() {
  const { groupName, description } = useSelector(
    (state: { crateFlashCards: FlashCards }) => state.crateFlashCards
  );
  const [touched, setTouched] = useState(false)
  const dispatch = useDispatch();
  const inputEl = useRef<null|HTMLInputElement>(null)
  const handeGroupNameChange = (name: string) => {
    dispatch(ChangeGroupName(name));
  };
  const handleDescriptionChange = (description: string) => {
    dispatch(ChangeDescription(description));
  };
  
  useEffect(()=>{
    inputEl.current?.addEventListener('focus',()=>{
      setTouched(true)
    })
  },[])

  return (
    <div className="bg-white text-black py-6 px-8 rounded-sm mt-3 flex flex-col gap-2">
      <div className="flex flex-col gap-1">
        <span>
          Create Group<sup>*</sup>
        </span>
        <input
          className="border-2 rounded-sm px-2 py-1 w-1/2"
          type="text"
          value={groupName}
          ref={inputEl}
          onChange={(e) => {
            handeGroupNameChange(e.target.value);
          }}
        ></input>
        {groupName===''&& touched && <span className="text-red-600">This field is required</span> }
      </div>
      <div className="flex flex-col gap-1">
        <span>
          Add Description
        </span>
        <textarea
          className="border-2 rounded-sm px-2 py-1 w-2/3"
          value={description}
          onChange={(e) => {
            handleDescriptionChange(e.target.value);
          }}
        ></textarea>
      </div>
    </div>
  );
}
