import Navbar from './Navabr';
import Home from "./Home";
import './App.css';
import Card from "./Card"
import Product from "./product";
import {Provider } from 'react-redux'
import store from './redux/store.jsx';
import { Outlet } from 'react-router-dom';


function App() {
  return (
    <>
    <Provider store={store}>
      <div style={{ backgroundColor: "black", color: "white", minHeight: "100vh" }}>
        <Navbar  />
        <Outlet/>
      </div>
    </Provider>
    </>
  );
}

export default App;
