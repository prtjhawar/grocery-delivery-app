import { Outlet } from "react-router-dom"
import Banner  from "../components/Banner.tsx"
import Navbar from "../components/Navbar.tsx"


const AppLayout = () => {
  return (
    <>
    <Banner />
    <Navbar />
    <main className="min-h-screen">
        <Outlet />
    </main>
    <p>footer</p>
    <p>cartsidebar</p>
   
    </>
  )
}

export default AppLayout