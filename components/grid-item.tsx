export default function GridItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className={"flex border-b items-center p-3 border-gray-100"}>
      <div className={"w-1/4 text-sm font-bold"}>{label}</div>
      <div className={"text-sm w-fit"}>{children}</div>
    </div>
  );
}
