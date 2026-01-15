import { useState } from "react";
//Hämtar useState från React
import "./App.css";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import PageItem from "./components/PageItem";
function App() {
  const [showAbout, setShowAbout] = useState(false);
  console.log(showAbout);
  const name = "© 2026 Maria Labrooy";
  //RAD 10 klura på hur jag får den att vara konstant
  return (
    <>
      <Header
        title="Maria Labrooy React Project"
        subtitle="Jag tränar JSX-regler, komponenter och props i mitt eget projekt."
      />
      <h1>M.L</h1>
      <PageItem />
      <button onClick={() => setShowAbout(!showAbout)}>
        {showAbout ? "Gå till Home" : "Gå till About"}
      </button>
      {showAbout ? <About /> : <Home />}
    </>
  );
}

export default App;
