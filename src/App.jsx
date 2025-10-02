// import { useState } from 'react'
import "./App.css";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Main from "./components/Main/Main";
import Navbar from "./components/Navbar/Navbar";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <Main></Main>
      <Footer></Footer>
    </>
  );
}

export default App;
