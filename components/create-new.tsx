import { FaPlus } from "react-icons/fa";

export default function CreateNew({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <div
      className={
        "p-4 border-4 border-dotted border-gray-500 rounded-xl cursor-pointer"
      }
      onClick={() => onClick()}
    >
      <div className={"flex flex-col items-center gap-y-2"}>
        <div>
          <FaPlus />
        </div>
        <div>{label}</div>
      </div>
    </div>
  );
}
