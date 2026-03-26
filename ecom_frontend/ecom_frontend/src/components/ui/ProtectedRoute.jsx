import { jwtDecode } from 'jwt-decode'
import React, {useState, useEffect} from 'react'
import api from '../../api.js'
import Loading from './Loading.jsx'
import {Navigate, useLocation} from 'react-router-dom'
const ProtectedRoute = ({children}) => {

    const [isAuthorized, setIsAuthorized] = useState(null)
    const location = useLocation()

    useEffect(() => {
        auth().catch(() => setIsAuthorized(false))
    }, [])

    const refreshToken = async () => {
        const refreshToken = localStorage.getItem("refresh")
        try{
            const res = await api.post("api/token/refresh/", {refresh: refreshToken})
            if(res.status === 200){
                localStorage.setItem("access", res.data.access)
                setIsAuthorized(true)
            }
            else{
                setIsAuthorized(false)
            }

        }
        catch(error){
            console.log(error)
            setIsAuthorized(false)
        }
    }

    const auth = async () => { //if the access token is expired run refreshToken()
        const token = localStorage.getItem("access")
        if(!token){
            setIsAuthorized(false) //token does not exist. not authorized return
            return;
        }
        const decoded = jwtDecode(token)
        const expiry_date = decoded.exp
        const current_time = Date.now() / 1000
        if(current_time > expiry_date){
            await refreshToken()
        }
        else{
            setIsAuthorized(true)
        }
    }

    if(isAuthorized === null){
        return <Loading />
    }

    return isAuthorized ? children : <Navigate to="/Login" state={{from: location}} replace/>; //can access the state variables in another component
    //replace => for the browser history stack
}
export default ProtectedRoute