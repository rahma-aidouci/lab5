import { useState } from "react";

function DisplayTab({ tab }) {
  const [items, setItems] = useState(tab);

  const handleClick = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  return (
    <ul>
      {items.map((item, index) => (
        <li
          key={index}
          onClick={() => handleClick(index)}
          style={{ cursor: "pointer" }}
        >
          Element {index + 1} is: {item}
        </li>
      ))}
    </ul>
  );
}

// qst5
function Exo2() {
  const tab = ["hello", "world", "from", "react"];
  const table2 = [ "heloo", "world"];

  return (
    <div>
      <h2>Table 1</h2>
      <DisplayTab tab={tab} />

      <h2>Table 2</h2>
      <DisplayTab tab={table2} />
    </div>
  );
}

export default Exo2;
