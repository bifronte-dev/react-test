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

export const StyleApp = () => {
  const [enabled, setEnabled] = useState<boolean>(true);
  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <h3>StyleApp</h3>
          <MyButton title="Pínchame" disabled={enabled} />
        </div>
      </div>
    </div>
  );
};
