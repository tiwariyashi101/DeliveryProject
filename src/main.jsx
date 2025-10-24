// index.js
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

// Pages / Components
import App from "./App.jsx"; // changed to layout (see App.jsx below)
import PizzaCard from "./page.jsx";
import LocationPage from "./location.jsx";
import Cart from "./Cart.jsx";
import Home from "./Home.jsx";
// import CartPage from "./pages/CartPage"; // create this file if you haven't already
// import PageDetails from "./PageDetails.jsx"; // optional: detail page using useParams
// import NotFound from "./pages/NotFound";
// import RouteError from "./components/RouteError";

// If you use Redux, import Provider and your store:
// import { Provider } from "react-redux";
// import store from "./redux/store";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [  
        { path: "/", element: <Home /> },  
         { path: "/cart", element: <Cart /> },
         {path:'/location', element:<LocationPage/>}
      ],
    },
  ],
  { basename: "/" }
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* If you use Redux, uncomment and wrap RouterProvider with Provider:
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    */}
    <RouterProvider router={router} />
  </StrictMode>
);
