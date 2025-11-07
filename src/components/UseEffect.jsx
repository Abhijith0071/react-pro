import React, { useEffect, useState } from "react";

function UseEffect() {
  const [count, setCount] = useState(1);
  const [calc, setCalc] = useState(0);

  // Runs once after initial render
  useEffect(() => {
    setCount((prev) => prev + 1);
  }, []);

  // Updates 'calc' whenever 'count' changes
  // useEffect(() => {
  //   setCalc(count * 2);
  // }, [count]);

  // Increments count every 1 second
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setCount((prev) => prev + 1);
  //   }, 1000);

  //   return () => clearTimeout(timer); // Cleanup on unmount
  // }, [count]);

  return (
    <div>
      <h1 style={{ color: "black" }}>{count}</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <h2 style={{ color: "black" }}>{calc}</h2>
    </div>
  );
}

export default UseEffect;
