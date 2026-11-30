import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({children}) => {

    const {user, loading} = useAuth();

    if(loading) return <p className='p-8'>Loading....</p>

    if(!user) return <Navigate to ='/login' replace/>

    return children;
  
}

export default ProtectedRoute;
