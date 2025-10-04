import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './Root.jsx'
import Home from './Componants/Home.jsx'
import Carddetails from './Componants/Carddetails.jsx'
import Instruction from './Componants/Instruction.jsx'
const router=createBrowserRouter([
  {
    path:'/',
    Component:Root,
    hydrateFallbackElement:<span className="loading loading-dots loading-xl"></span>,

    children:[
      {
        index:true,
        loader:()=>fetch('recipe.json'),
        Component: Home
      },
      {
        path: '/home',
        Component: Home
      },
      {
        path:'/details/:id',
        loader:({params})=>fetch(`recipe.json/${params.id}`),
        Component: Carddetails
      },
      {
        path:'/instruction/:id',
        loader:({params})=>fetch(`recipe.json/${params.id}`),
        Component: Instruction
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
