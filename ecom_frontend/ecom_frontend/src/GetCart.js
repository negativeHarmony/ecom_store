import api from './api.js'
import {useState, useEffect} from 'react'

const getCart = () => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [cartClear, setCartClear] = useState(false)

    const get_cart = async () => {
        const cart_code = localStorage.getItem("cart_code");
        if (!cart_code) {
        setLoading(false);
        return; // No cart to fetch
        }
        await api.get(`get_cart?cart_code=${cart_code}`)
        .then(res => {
            console.log("Cart data from API:", res.data);
            setCart(res.data);
            setLoading(false)
        })
        .catch(err => {
            console.error("Error fetching cart:", err);
            setError(true);
        })
    }

        useEffect(() => {

        
        get_cart()

        }, [cartClear]);

        return {cartClear, setCartClear, error, setError, loading, setLoading, cart, setCart}
}

export default getCart