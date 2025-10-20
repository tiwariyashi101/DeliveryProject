// index.js
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LocationPage from './location.jsx'
import './index.css'
import App from './App.jsx'
import PizzaCard from './page.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/page", element: <PizzaCard /> },
  { path:"/location", element:<LocationPage/>}
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
