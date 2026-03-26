import Navbar from "./NavBar.jsx"
import Footer from './Footer.jsx'
import {Outlet} from 'react-router-dom'

const MainLayout = () => {
    return(
    <>
    <Navbar />
    <Outlet />
    <Footer />
    </>
)
}
export default MainLayout
