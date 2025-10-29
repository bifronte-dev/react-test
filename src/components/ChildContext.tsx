import { useTheme } from "../hooks/useTheme";

export const ChildContext: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      style={{
        background: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000" : "#fff",
      }}
    >
      <h3>ChildContext</h3>
      <h4>Current Theme: {theme}</h4>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
};
