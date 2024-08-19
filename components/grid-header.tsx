export default function GridHeader({ title }: { title: string }) {
  return (
    <div
      className={
        "flex p-1 gap-4 text-lg border-b-2 border-gray-300 font-bold mt-2"
      }
    >
      {title}
    </div>
  );
}
