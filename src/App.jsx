import Navbar from './Navabr';
import Home from "./Home";
import './App.css';
import Card from "./Card"
import Product from "./product";

function App() {
  return (
    <>
      <div style={{ backgroundColor: "black", color: "white", minHeight: "100vh" }}>
        <Navbar  />
        <Home />
        {/* <Card/> */}
        <Product/>
     
      </div>
    </>
  );
}

export default App;
