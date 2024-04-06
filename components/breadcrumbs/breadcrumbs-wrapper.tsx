export default function BreadcrumbsWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="my-2 text-sm md:text-lg breadcrumbs bg-gray-500 text-white rounded p-2">
      <ul>{children}</ul>
    </div>
  );
}
