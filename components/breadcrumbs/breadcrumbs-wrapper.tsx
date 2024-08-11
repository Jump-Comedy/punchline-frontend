export default function BreadcrumbsWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mb-2 text-sm breadcrumbs border-b text-gray-700 rounded p-1">
      <ul>{children}</ul>
    </div>
  );
}
