export default function GridHeader({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={"flex p-1 gap-4 border-b-2 border-gray-300 mt-2"}>
      <div className={"flex justify-between w-full"}>
        <div className={"text-lg font-bold "}>{title}</div>
        {children && <div>{children}</div>}
      </div>
    </div>
  );
}
