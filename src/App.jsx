import { useState } from 'react';
import './App.css';

function App() {
  let [firstInput, setFirstInput] = useState("");
  let [secondInput, setSecondInput] = useState("");
  let [thirdInput, setThirdInput] = useState("");

  let [displayedArray, setDisplayedArray] = useState([]);

  let display = () => {
    let myArr = [firstInput, secondInput, thirdInput];
    setDisplayedArray(myArr);
  };

  return (
    <div>
      <h1>Display App</h1>

      <div>
        <input
          placeholder='Price'
          onChange={(e) => setFirstInput(e.target.value)}
          type="text"
          value={firstInput}
        />
        <input
          placeholder='Discount'
          onChange={(e) => setSecondInput(e.target.value)}
          type="text"
          value={secondInput}
        />
        <input
          placeholder='Description'
          onChange={(e) => setThirdInput(e.target.value)}
          type="text"
          value={thirdInput}
        />
      </div>
      <button onClick={display}>Display Inputs</button>

      <div>
        <h2>Displayed Values:</h2>
        <div>
          {displayedArray.map((item, index) => (
            <div key={index}>
              {item === "" ? "(Empty)" : item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;


