import { useCallback, useEffect, useState } from "react";
import "./randomcolorgenerator.css";

const RandomColorGenerator = () => {
  const [typeOfColor, setTypeOfColor] = useState("hex");
  const [color, setColor] = useState("#000000");

  const generateRandomColor = useCallback(() => {
    if (typeOfColor === "rgb") {
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);
      setColor(`rgb(${r},${g},${b})`);
    } else {
      const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
      let hexColor = "#";
      for (let i = 0; i < 6; i++) {
        hexColor += hex[Math.floor(Math.random() * hex.length)];
      }
      setColor(hexColor);
    }
  }, [typeOfColor]);

  useEffect(() => {
    generateRandomColor();
  }, [generateRandomColor]);

  return (
    <div
      className="container"
      style={{
        background: color,
      }}
    >
      <h1>Random Color Generator</h1>
      <button onClick={() => setTypeOfColor("hex")}>Generate HEX Color</button>
      <button onClick={() => setTypeOfColor("rgb")}>Generate RGB Color</button>
      <button onClick={generateRandomColor}>Generate Random Color</button>

      <div className="colorContainer">
        <h3>{typeOfColor === "rgb" ? "RGB Color" : "HEX Color"}</h3>
        <h1>{color}</h1>
      </div>
    </div>
  );
};

export default RandomColorGenerator;
