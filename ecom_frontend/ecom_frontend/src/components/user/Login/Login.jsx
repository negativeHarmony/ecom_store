// Login.js
import React from 'react';
import styles from './Login.module.css';
import {useState, useEffect} from 'react';
import api from '../../../api.js'
import Loading from '../../ui/Loading.jsx'
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../context/AuthContext.jsx';
import { useContext } from 'react';
import { ToastContext } from '../../ui/ToastProvider.jsx'
const Login = () => {
    const [username, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const userInfo = {username, password}
    const location = useLocation()
    const navigate = useNavigate()
    const {isAuthenticated, setIsAuthenticated, get_username} = useContext(AuthContext)
    const { showToast } = useContext(ToastContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        api.post('api/token/', userInfo)
        .then(res => {
            console.log(res.data)
            localStorage.setItem("access", res.data.access)
            localStorage.setItem("refresh", res.data.refresh)
            setLoading(false)
            setUserName("")
            setPassword("")
            setError("")
            get_username()
            setIsAuthenticated(true)
            const from = location?.state?.from.pathname || "/";
            showToast('Signed in successfully', 'success')
            navigate(from, {replace:true}) // go baack to path where location was set // in this case /loding
        })
        .catch(err => {
            console.log(err.message)
            setError(err.message)
            setLoading(false)
        }) //if theres an error you should put the code o handle that here 
    }

    if(loading){
        return <Loading/>
    }

    if(isAuthenticated){
        return (<h1>you are already signed in</h1>)
    }

  return (
    
    <div className={styles.loginContainer}>
      <div className={styles.loginCard}>
        <div className={styles.brandSection}>
          <h1 className={styles.brandLogo}>ShopEase</h1>
          <p className={styles.brandTagline}>Sign in to your account</p>
        </div>
        {error ? <h1>The following error occured while trying to log in: {error}</h1> : ""}
        <form className={styles.loginForm} onSubmit={(e) => handleSubmit(e)}>
          <div className={styles.inputGroup}>
            <label htmlFor="username" className={styles.inputLabel}>Username</label>
            <input 
              type="text" 
              id="username" 
              className={styles.formInput}
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>
          
          <div className={styles.inputGroup}>
            <div className={styles.passwordHeader}>
              <label htmlFor="password" className={styles.inputLabel}>Password</label>
              <a href="#" className={styles.forgotLink}>Forgot password?</a>
            </div>
            <input 
              type="password" 
              id="password" 
              className={styles.formInput}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <div className={styles.rememberMe}>
            <input 
              type="checkbox" 
              id="remember" 
              className={styles.checkbox}
            />
            <label htmlFor="remember" className={styles.rememberLabel}>
              Remember me
            </label>
          </div>
          
          <button type="submit" className={styles.loginButton} disable={loading ? true : false}>
            Sign In
          </button>
        </form>
        
        <div className={styles.divider}>
          <span>or continue with</span>
        </div>
        
        <div className={styles.socialLogin}>
          <button className={styles.socialButton}>
            <svg className={styles.socialIcon} viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
          
          <button className={styles.socialButton}>
            <svg className={styles.socialIcon} viewBox="0 0 24 24" fill="#1877F2">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Continue with Facebook
          </button>
        </div>
        
        <p className={styles.signupLink}>
          Don't have an account? <a href="/signup" className={styles.signupText}>Sign up</a>
        </p>
      </div>
      
      <div className={styles.decorativeElement}></div>
    </div>
  );
};

export default Login;