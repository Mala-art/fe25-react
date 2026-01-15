import { useState } from "react";
function PageItem() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);
  function addItem() {
    if (text.trim() === "") return;
    setItems([...items, text.trim()]);
    setText("");
  }

  return (
    <div className="card">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Skriv något..."
      />

      <button onClick={addItem}>Lägg till</button>

      <p>Du har {items.length} saker i listan.</p>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default PageItem;
