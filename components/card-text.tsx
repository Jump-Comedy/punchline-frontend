export default function CardText({
  title,
  action,
  children,
}: {
  title: string;
  action?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card bg-base-100 sm:w-full md:min-w-96 md:w-fit shadow-lg">
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        {children}
        {action && (
          <div className="card-actions justify-end">
            <button className="btn btn-primary">{action}</button>
          </div>
        )}
      </div>
    </div>
  );
}
