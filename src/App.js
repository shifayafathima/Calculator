import './App.css';
import ButtonPanel from './components/ButtonPanel';
import Display from './components/Display';
import { useEffect, useState } from 'react';

import { evaluate } from 'mathjs';

function App() {

  const [datainput, setInput] = useState("0");

  // Cursor position state
  const [cursorPosition, setCursorPosition] = useState(1);

  function calculate(num) {

    // CLEAR
    if (num === "c") {

      setInput("0");
      setCursorPosition(1);

    }

    // EQUAL
    else if (num === "=") {

      try {

        const result = evaluate(datainput).toString();

        setInput(result);
        setCursorPosition(result.length);

      } catch {

        setInput("Error");
        setCursorPosition(5);
      }

    }

    // BACKSPACE BUTTON
    else if (num === "back") {

      if (datainput.length === 1) {

        setInput("0");
        setCursorPosition(1);

      } else {

        const updatedValue =
          datainput.slice(0, cursorPosition - 1) +
          datainput.slice(cursorPosition);

        setInput(updatedValue);

        setCursorPosition((prev) =>
          prev > 0 ? prev - 1 : 0
        );
      }

    }

    // LEFT ARROW BUTTON
    else if (num === "left") {

      setCursorPosition((prev) =>
        prev > 0 ? prev - 1 : 0
      );

    }

    // RIGHT ARROW BUTTON
    else if (num === "right") {

      setCursorPosition((prev) =>
        prev < datainput.length
          ? prev + 1
          : datainput.length
      );

    }

    // NORMAL INPUT
    else if (datainput === "0") {

      setInput(num);
      setCursorPosition(1);

    } else {

      const newValue =
        datainput.slice(0, cursorPosition) +
        num +
        datainput.slice(cursorPosition);

      setInput(newValue);

      setCursorPosition(cursorPosition + 1);
    }
  }

  useEffect(() => {

    const handlekeyboard = (e) => {

      if (e.key === "Enter") {

        e.preventDefault();
        calculate("=");

      }

      else if (e.key === "Escape") {

        calculate("c");

      }

      else if (e.key === "Backspace") {

        calculate("back");

      }

      else if (e.key === "ArrowLeft") {

        calculate("left");

      }

      else if (e.key === "ArrowRight") {

        calculate("right");

      }

      else {

        const allowedKeys = "0123456789+-*/.";

        if (allowedKeys.includes(e.key)) {
          calculate(e.key);
        }
      }
    };

    document.addEventListener("keydown", handlekeyboard);

    return () => {
      document.removeEventListener("keydown", handlekeyboard);
    };

  }, [datainput, cursorPosition]);

  return (

    <div className="App">

      <div className="disbtn">

        <Display
          datainput={datainput}
          cursorPosition={cursorPosition}
        />

        <ButtonPanel send={(num) => { calculate(num) }} />

      </div>

    </div>
  );
}

export default App;