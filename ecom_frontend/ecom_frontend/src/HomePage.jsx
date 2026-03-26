import ProductGrid from "./components/ProductGrid.jsx"
import Banner from './components/ui/Banner.jsx'
import api from './api.js'
import { useEffect, useState } from 'react'
import Loading from './components/ui/Loading.jsx'
import ErrorPage from './components/ui/ErrorPage.jsx' // Import the ErrorPage
import { generateCartCode } from "./GenerateCartCode.js";

const HomePage = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false)

    const fetchProducts = () => {
        setLoading(true)
        setError(false)
        api.get("products")
            .then(res => {
                setProducts(res.data)
                setLoading(false)
            })
            .catch(err => {
                console.log("API Error:", err)
                setError(true)
            })

    }
    useEffect(() => {
        // If redirected back with success params, rotate the cart code
        try{
            const params = new URLSearchParams(window.location.search)
            const paid = params.get('paid')
            if(paid === '1'){
                localStorage.removeItem("cart_code")
                localStorage.setItem("cart_code", generateCartCode())
                // Clean up URL params
                window.history.replaceState({}, document.title, window.location.pathname)
            }
        }catch(e){}
        if (localStorage.getItem("cart_code") === null) {
            localStorage.setItem("cart_code", generateCartCode());
        }
    }, [])
    useEffect(() => {
        fetchProducts()
    }, [])

    if (loading) {
        return <Loading />; 
    }

    if (error) {
        return <ErrorPage onRetry={fetchProducts} />
    }

    return (
        <>
            <Banner />
            <ProductGrid products={products} />
        </>
    ) 
}

export default HomePage