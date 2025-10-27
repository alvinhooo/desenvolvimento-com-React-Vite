import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import Home from './routes/Home.tsx'
import Singnin from './routes/Signin.tsx'
import Singnup from './routes/Signup.tsx'


type PrivateProps ={
  Item: React.ComponentType
}

import useAuth from './hooks/useAuth.tsx'
import { AuthProvider } from './context/auth.tsx'

const Private = ({Item}:PrivateProps)=>{
  const signed = useAuth().signed
  return signed ? <Item/> : <Navigate to='/signin'/>
}

const router = createBrowserRouter([{
  path: '/',
  element: <App/>,
  children:[
    {path: '/', element: <Singnin/>},
    {path: '/', element: <Private Item={Home}/>},
    {path: '/', element: <Singnin/>},
    {path: '/', element: <Singnup/>}
  ]
}])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}/>
    </AuthProvider>
  </StrictMode>,
)
