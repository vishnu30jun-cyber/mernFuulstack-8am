import React, { useEffect } from 'react'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import App from '../App'
import Register from '../Pages/Register'
import Login from '../Pages/Login'
import ProductsContainer from '../Components/ProductsContainer'
import AdminPannel from '../Components/AdminPannel'
import { useDispatch, useSelector } from 'react-redux'
import { isCurrentUser } from '../utility/UserSlice'
const RouterShow = () => {
  const dispatch = useDispatch()
  const {} = useSelector((state) => state.users);
    const router = createBrowserRouter([
      {
        path: "/",
        element: <App />,
        children: [
          { path: "/", element: <ProductsContainer /> },
          { path: "/Admin", element: <AdminPannel /> },
        ],
      },
      { path: "/register", element: <Register /> },
      { path: "/login", element: <Login /> },
    ]);
    useEffect(()=>{
        // dispatch(isCurrentUser())
    },[])
  return (
        <RouterProvider router={router}/>
  )
}

export default RouterShow