import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import MainLayout from './components/ui/Mainlayout.jsx'
import HomePage from './HomePage.jsx'
import NotFoundPage from './components/ui/NotFoundPage.jsx'
import Loading from './components/ui/Loading.jsx'
import AboutPage from './components/AboutPage.jsx'
import Login from './components/user/Login/Login.jsx'
import ProtectedRoute from './components/ui/ProtectedRoute.jsx'
import ProductDetail from './components/productDetail/ProductDetail.jsx'
import CartPage from './components/Cart/CartPage.jsx'
import CheckoutPage from './components/checkoutPage/CheckoutPage.jsx'
import AuthProvider from './context/AuthContext.jsx'
import CartProvider from './context/CartContext.jsx'
import Profile from './components/user/Profile/Profile.jsx'
import CheckoutSuccess from './components/checkoutPage/CheckoutSuccess.jsx'
import CategoryPage from './components/categories/CategoryPage.jsx'
import SearchResults from './components/search/SearchResults.jsx'
import SignUp from './components/user/SignUp/SignUp.jsx'


function App() {
  return (
    <AuthProvider>
      <CartProvider>
      <BrowserRouter>
      <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="product/:slug" element={<ProductDetail />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="categories/:slug" element={<CategoryPage />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="checkout" element={<ProtectedRoute children={<CheckoutPage />} />} />
        <Route path="checkout/success" element={<CheckoutSuccess />} />
        <Route path="profile" element={<ProtectedRoute children={<Profile />} />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="Login" element={<Login />} />
      </Route>
      <Route path="loading" element={<ProtectedRoute children={<Loading />} />} />
      </Routes>
      </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
