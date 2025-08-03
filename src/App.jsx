// Import the core React library and ReactDOM to render to the page
import React, {useState,useEffect} from "react";
import ReactDOM from "react-dom/client";
import './App.css';
import DisplayGraph from './Graph.jsx';
// Create a functional component called App
function App() {
  // useState is a React Hook that lets us manage component state
  const [count, setCount] = React.useState(0); //with useState the first variable is the value, and the 2nd sets the value 
  const [load,setLoad] = React.useState(true);
  const [watering,setWatering] = React.useState(false);
  const [graph,showGraph] = React.useState(false);

      useEffect(() => {
      //defining setInterval as a variable makes it easy to clear the setInterval
      const interval = setTimeout(() => {
      load = setLoad(false);
    }, 5000);
    //the return function clears up This stops the interval when the component unmounts or 
    // before re-running the effect
    return () => clearTimeout(interval);
  }, []);

  function showMoisture(){
      useEffect(() => {
      //defining setInterval as a variable makes it easy to clear the setInterval
      const interval = setInterval(() => {
      const fakeMoisture = Math.floor(Math.random() * 100); // simulate sensor
      setCount(fakeMoisture);
    }, 5000);
    //the return function clears up This stops the interval when the component unmounts or 
    // before re-running the effect
    return () => clearInterval(interval);
  }, []);

  }
 

  // This function will be called when the button is clicked
  function handleClick() {
    setCount(count + 1); // Update state (triggers re-render)
    console.log("Clicked!");
  }

  function waterPlants(){
    console.log("Watring")
    fetch("http://192.168.1.10/getTime");
  }

  function loadingTxt(){
    return (<h1>Loading...</h1>)
  }

  function showGraphUpdate(){
    showGraph(!graph);
    console.log(graph);
  }

  function isWatering(){
    setWatering(true);
    const interval = setTimeout(()=>{
      setWatering(false);
    },2500)
   
  }
showMoisture();
  // JSX syntax (looks like HTML) to render UI
  return (
    <div className = "main">
      {load && loadingTxt()}; 
      {graph && <DisplayGraph option="line"/>}
      {watering && <h1>Watering plant...</h1>}
      {!graph && <h1>Hello, React 👋</h1>}
      <p>You clicked the button {count} times.</p>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={() => {waterPlants();isWatering();}}>Water Plant</button>
      <button onClick={showGraphUpdate}>Show Graph</button>
    </div>

  );
}

// Get a reference to the HTML element where the app will be mounted
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render the App component to the page
root.render(<App />);

export default App;