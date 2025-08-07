import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './pages/Contact'
import Country from './Pages/Country'
import AppLayout from './components/Layout/AppLayout'
import Error from './pages/Error'
import CountryDetails from './components/layout/CountryDetails'

const App = () => {
  const router = createBrowserRouter([
    {
    path:"/",
    element:<AppLayout/>,
    errorElement:<Error/>,
    children:[
      {
        path:"/",
        element:<Home/>
      },
      {
        path:"/about",
        element:<About/>
      },
      {
        path:"/contact",
        element:<Contact/>
      },
      {
        path:"/country",
        element:<Country/>
      },
     {
      path:"/country/:id",
      element:<CountryDetails/>
     }
    ]
    }
  ])

  return (
  <>
  <RouterProvider router={router}/>
  </>
  )
}

export default App
