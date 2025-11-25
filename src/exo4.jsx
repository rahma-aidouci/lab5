import { useState } from "react";

function Exo4() {
  const [height, setHeight] = useState("");  
  const [width, setWidth] = useState("");    
  const [color, setColor] = useState("");    
  const [divs, setDivs] = useState([]);    

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (height && width && color) {
      setDivs([...divs, { height, width, color }]);
      setHeight("");
      setWidth("");
      setColor("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Divs</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input 
            type="text" 
            placeholder="Height (px)" 
            value={height} 
            onChange={(e) => setHeight(e.target.value)} 
          />
        </div>
        <div>
          <input 
            type="text" 
            placeholder="Width (px)" 
            value={width} 
            onChange={(e) => setWidth(e.target.value)} 
          />
        </div>
        <div>
          <input 
            type="text" 
            placeholder="Background Color" 
            value={color} 
            onChange={(e) => setColor(e.target.value)} 
          />
        </div>
        <button type="submit">Add Div</button>
      </form>

      <div>
        {divs.map((d, index) => (
          <div
            key={index}
            style={{
              height: `${d.height}px`,
              width: `${d.width}px`,
              backgroundColor: d.color,
              marginBottom: "10px"
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default Exo4;
