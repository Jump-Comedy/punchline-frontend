import { FaCircleInfo } from "react-icons/fa6";
export default function GridItem({
  label,
  children,
  tooltip,
  description,
}: {
  label: string;
  children: React.ReactNode;
  tooltip?: string | React.ReactNode;
  description?: React.ReactNode;
}) {
  return (
    <div className={"flex border-b items-start p-3 gap-4 border-gray-100"}>
      <div className={"w-1/4 text-sm flex items-center gap-x-1"}>
        <div className={"flex flex-col"}>
          <div className={"font-bold"}>{label}</div>
          <div>{description}</div>
        </div>

        {tooltip && (
          <div className={"tooltip tooltip-right"} data-tip={tooltip}>
            <FaCircleInfo className={"text-gray-400"} />
          </div>
        )}
      </div>
      <div className={"text-sm w-fit"}>{children}</div>
    </div>
  );
}
