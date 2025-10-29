import React, { useCallback, useState } from "react";

export const CallbackApp = () => {
  const [value, setValue] = useState("Change me");

  const handleChange = useCallback<React.ChangeEventHandler<HTMLInputElement>>(
    (event) => {
      setValue(event.currentTarget.value);
    },
    [setValue]
  );

  return (
    <>
      <h3>CallbackApp</h3>
      <input value={value} onChange={handleChange} />
      <p>Value: {value}</p>
    </>
  );
};
