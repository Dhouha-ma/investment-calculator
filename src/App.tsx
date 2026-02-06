import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Results from "./components/Results";
import UserInput from "./components/UserInput";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  const inputIsInvalid = userInput.duration >= 1;

  const handleCHange = (inputIdentifier: string, newValue: string) => {
    setUserInput((prevUserInput) => {
      return {
        ...prevUserInput,
        [inputIdentifier]: +newValue,
      };
    });
  };

  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleCHange} />
      {!inputIsInvalid && (
        <p className="center">Please enter a duration greater than zero.</p>
      )}
      {inputIsInvalid && <Results input={userInput} />}
    </>
  );
}

export default App;
