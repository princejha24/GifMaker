import { useEffect } from "react";
import "./App.css";
import Random from "./components/Random";
import Tag from "./components/Tag";

function App() {
 /* useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);*/
  return (
    <div className="w-full h-screen flex flex-col background relative overflow-x-hidden items-center">
      <h1 className="bg-white rounded-lg  w-11/12 text-center  mt-[40px] px-10 py-2 text-3xl font-bold  ">RANDOM GIFS</h1>
      <div className="flex flex-col w-full items-center gap-y-10 mt-[30px] ">
            <Random/>
            <Tag/>
      </div>
    </div>
  );
}

export default App;
//axios is a library used to make HTTP requests from the browser to a server. It is promise-based and works both in the browser and in a Node.js environment.    <div className="App">

//custom hook useEffect is used to perform side effects in function components. It takes two arguments: a function that contains the side-effect logic, and an optional array of dependencies that determine when the effect should be re-run. If the dependencies change, the effect will be re-executed. If the array is empty, the effect will only run once after the initial render.
     

