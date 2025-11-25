import { useState } from "react";

function Exo1() {
  const [clicked1, setClicked1] = useState(false);
  const [toggleCount, setToggleCount] = useState(0);
  const [buttonMsg, setButtonMsg] = useState("");
  const [counter, setCounter] = useState(0);

  return (
    <div>
      <h2>Click Button</h2>
      <button onClick={() => setClicked1(true)}>ClickMe</button>
      {clicked1 && <p>Clicked</p>}


      <h2>Toggle Button</h2>
      <button onClick={() => setToggleCount(toggleCount + 1)}>Toggle</button>
      <p>{toggleCount % 2 === 1 ? "Clicked" : "Not Clicked"}</p>

     
      <h2>Three Buttons</h2>
      <button onClick={() => setButtonMsg("Button #1 was clicked")}>Button1</button>
      <button onClick={() => setButtonMsg("Button #2 was clicked")}>Button2</button>
      <button onClick={() => setButtonMsg("Button #3 was clicked")}>Button3</button>
      <p>{buttonMsg}</p>

    
      <h2>Counter</h2>
      <h1>{counter}</h1>
      <button onClick={() => setCounter(counter + 1)}>Inc</button>
      <button onClick={() => setCounter(counter - 1)}>Dec</button>

    </div>
  );
}

export default Exo1;
