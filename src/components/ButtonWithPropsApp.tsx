import React, { useState } from "react";

interface MyButtonProps {
  title: string;
  disabled: boolean;
}

function MyButton({ title, disabled }: MyButtonProps) {
  return (
    <button className="btn btn-primary" disabled={disabled}>
      {title}
    </button>
  );
}

export const ButtonWithPropsApp = () => {
  const [enabled, setEnabled] = useState<boolean>(true);
  return (
    <div>
      <h3>ButtonWithPropsApp</h3>
      <MyButton title="Pínchame" disabled={enabled} />
    </div>
  );
};
