import React, { useState } from "react";
import { useErrorHandler } from "@hooks/error-handler";
import Editable from "@components/editable";

export function EditableField2({
  display,
  children,
  onSave,
}: {
  onSave?: () => Promise<void>;
  display: string | React.ReactNode;
  children: any;
  emptyDisplay?: string;
  valueType?: "string" | "integer";
}) {
  const [editing, setEditing] = useState(false);

  const handleSave = useErrorHandler(async () => {
    if (onSave) {
      await onSave();
    }
    setEditing(false);
  });
  return (
    <div>
      <Editable
        clickToEdit={true}
        isButton={true}
        onSave={handleSave}
        editing={editing}
        setEditing={setEditing}
        display={display}
      >
        {children}
      </Editable>
    </div>
  );
}
