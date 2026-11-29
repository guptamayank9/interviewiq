import api from '../api/axios'
import { createContext, useContext, useEffect, useState } from "react";


// Context object (data yahin store hota hai)
const AuthCtx = createContext(null);

const AuthContext = ({children}) => {
  
    const[user, setUser] = useState(null);
    const[loading, setLoading] = useState(true);

  // App khulte hi check karo: cookie valid hai ya nahi

  useEffect(()=>{
    api
    .get('/auth/me')
    .then((res)=>setUser(res.data.user))
    .catch(()=>setUser(null))
    .finally(()=>setLoading(false));
  },[]);


  const loginWithGoogle = async (credential) =>{
    const res = await api.post('/auth/google', {credential});
    setUser(res.data.user);
  };

  const logout = async () =>{
    await api.post('/auth/logout');
    setUser(null);
  }



  return (
    <AuthCtx.Provider value={{user, loading, loginWithGoogle, logout}}>
    {children}  
    </AuthCtx.Provider>
  )
};

// Baaki components isse user/logout waghera lenge
export const useAuth = () => useContext(AuthCtx);


export default AuthContext
