import React, { useState } from "react";

export const DomApp = () => {
  const [value, setValue] = useState("Change me");

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setValue(event.currentTarget.value);
  }

  return (
    <>
      <h3>DomApp</h3>
      <input value={value} onChange={handleChange} />
      <p>Value: {value}</p>
    </>
  );
};
