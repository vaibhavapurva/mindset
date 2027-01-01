import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './compoment/Header'
import Body from './compoment/Body'
// import Footer from './compoment/footer'
import About from './compoment/About'
import Contact from './compoment/Contact'
import {createBrowserRouter,RouterProvider, Outlet, Router} from 'react-router-dom'
import './index.css'
import { createRoot } from 'react-dom/client'
import Technologies from './compoment/Technologies'
import Programs from './compoment/Programs'
import Errorpage from './compoment/Errorpage'
function App() {

  return (
    <>
      <Header/>
      {/* <Body/> */}
        {/* <About/> */}
        {/* <Contact/> */}
        <Outlet/>: 
       {/* <Footer/> */}
    </>
  )
}

const appRouter = createBrowserRouter([
  {path: '/',
  element: <App/>,
  children:[
    {
      path: '/',
      element: <Body/>,
    },
    {
      path: '/about',
      element: <About/>
    },
    {
      path: '/contact',
      element: <Contact/>
    },
    {
      path:"/technologies",
      element: <Technologies/>
    },
    {
      path:"/programs",
      element: <Programs/>
    },{
      path:"/error",
      element: <Errorpage/>
    }
  ],
  errorElement: <Errorpage/>
  }
])

const root =createRoot(document.getElementById("root"));


root.render(<RouterProvider router={appRouter} />)
