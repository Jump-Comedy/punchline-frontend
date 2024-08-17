export default function CardImage({
  title,
  actions,
  children,
  image,
}: {
  image: React.ReactNode;
  title: string;
  actions?: string | React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="card bg-base-100 w-96 shadow-xl">
      <figure className="px-10 pt-10">{image}</figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">{title}</h2>
        {children}
        {actions && <div className="card-actions">{actions}</div>}
      </div>
    </div>
  );
}
