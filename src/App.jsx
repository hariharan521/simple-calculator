import { useState } from "react";

const buttons = [
  ["C", "+/-", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
];

export default function App() {
  const [display, setDisplay] = useState("0");
  const [first, setFirst] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitNext, setWaitNext] = useState(false);
const handleNumber = (val) => {  // ✅ val
    if (waitNext) {
      setDisplay(val);
      setWaitNext(false);
    } else {
      setDisplay(display === '0' ? val : display + val); // ✅
    }
  };

  const handleOperator = (op) => {
    setFirst(parseFloat(display));
    setOperator(op);
    setWaitNext(true);
  };

  const calculate = () => {
    if (first === null || operator === null) return;
    const second = parseFloat(display);
    let result;
    if (operator === "+") result = first + second;
    else if (operator === "−")
      result = first - second; // ✅
    else if (operator === "×") result = first * second;
    else if (operator === "÷") result = second !== 0 ? first / second : "Error";

    setDisplay(String(parseFloat(result.toFixed(10))));
    setFirst(null);
    setOperator(null);
    setWaitNext(true);
  };
const handleDot = () => {
    if (waitNext) { setDisplay('0.'); setWaitNext(false); return; }
    if (!display.includes('.')) setDisplay(display + '.');
  };
  const handleClick = (val) => {
    if (val === "C") {
      setDisplay("0");
      setFirst(null);
      setOperator(null);
      setWaitNext(false);
    } else if (val === "+/-") setDisplay(String(parseFloat(display) * -1));
    else if (val === "%") setDisplay(String(parseFloat(display) / 100));
    else if (val === "=") calculate();
    else if (["+", "−", "×", "÷"].includes(val)) handleOperator(val);
    else if (val === ".") handleDot();
    else handleNumber(val);
  };

  const isOperator = (val) => ["+", "−", "×", "÷"].includes(val);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="bg-black rounded-3xl p-5 w-80 shadow-2xl">
        <div className="text-right mb-4 px-2">
          <p className="text-gray-500 text-sm h-5">
            {first !== null ? `${first} ${operator}` : ""}
          </p>

          <p className="text-white text-5xl font-light truncate mt-1">
            {display.length > 9
              ? parseFloat(display).toExponential(3)
              : display}
          </p>
        </div>

        {buttons.map((row, i) => (
          <div
            key={i}
            className={`grid gap-3 mb-3 ${row.length === 3 ? "grid-cols-3" : "grid-cols-4"}`}
          >
            {row.map((btn) => (
              <button
                key={btn}
                onClick={() => handleClick(btn)}
                className={`                  h-16 rounded-full text-xl font-medium transition active:scale-95
                  ${btn === "0" && row.length === 3 ? "col-span-1" : ""}
                  ${
                    btn === "C" || btn === "+/-" || btn === "%"
                      ? "bg-gray-400 text-black hover:bg-gray-300"
                      : isOperator(btn) || btn === "="
                        ? "bg-orange-500 text-white hover:bg-orange-400"
                        : "bg-gray-700 text-white hover:bg-gray-600"
                  }
`}
              >
                {btn}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
