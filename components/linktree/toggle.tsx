type ToggleProps = {
  enabled?: boolean;
  onClick: () => void;
};
export default function Toggle({ onClick, enabled }: ToggleProps) {
  return (
    <div className={"flex items-center"}>
      <input
        type="checkbox"
        onClick={onClick}
        className="toggle toggle-success toggle-xs"
        checked={enabled}
      />
    </div>
  );
}
