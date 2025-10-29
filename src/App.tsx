import React from "react";
import { ButtonWithPropsApp } from "./components/ButtonWithPropsApp";
import { ReducerApp } from "./components/ReducerApp";
import ContextApp from "./components/ContextApp";
import { ContextAppDos } from "./components/ContextAppDos";
import { CallbackApp } from "./components/CallbackApp";
import { StyleApp } from "./components/StyleApp";
import { DomApp } from "./components/DomApp";
import { ThemeContextProvider } from "./contexts/ThemeContextProvider";
import { ChildContext } from "./components/ChildContext";

function App() {
  return (
    <div className="App">
      <StyleApp />
      <ButtonWithPropsApp />
      <ReducerApp />
      <ContextApp />
      <ContextAppDos />
      <CallbackApp />
      <DomApp />
      <ThemeContextProvider>
        <h2>Context provider</h2>
        <ChildContext />
      </ThemeContextProvider>
    </div>
  );
}

export default App;
