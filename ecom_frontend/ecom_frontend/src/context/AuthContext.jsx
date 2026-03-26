import {createContext, useState, useEffect} from 'react'
import {jwtDecode} from 'jwt-decode'
import api from "../api.js"

export const AuthContext = createContext(false)


const AuthProvider = ({children}) => { 
    const [isAuthenticated, setIsAuthenticated] = useState(false) //A user logs in, and your Login.jsx component calls setIsAuthenticated(true).
    // This setIsAuthenticated function was passed down from the AuthProvider. Calling it updates the isAuthenticated state inside the AuthProvider.
    const [username, setUsername] = useState("")
    const handleAuth = () => {
        const token = localStorage.getItem("access")
        if(token){
            const decoded = jwtDecode(token)
            const expiry_date = decoded.exp
            const current_date = Date.now() / 1000
            if(expiry_date > current_date){
                setIsAuthenticated(true) // Because its state has changed, the AuthProvider component re-renders.
            }
        }
    }

    function get_username(){
        api.get("get_username").then(res => setUsername(res.data.username)).catch(err => console.log("Auth context error", err.message))
    }

    useEffect(() => {
        handleAuth()
        get_username()
    }, [])

    const authValue = {isAuthenticated, setIsAuthenticated, get_username, username, setUsername}
    return <AuthContext.Provider value={authValue}>
        {children}
    </AuthContext.Provider>
}
export default AuthProvider