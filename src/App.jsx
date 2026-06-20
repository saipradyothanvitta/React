import "./App.css";
import Home from "./components/home";
import About from "./components/about";
export default function App(){
  return(
    <>
      <h1>hellooo</h1>
      { 0 > 1 ? <Home /> : <About />}
      <br /><br />
      <Home/>
    </>
  )
}