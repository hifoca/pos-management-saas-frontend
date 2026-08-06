import LoginSection from "@/features/auth/pages/LoginSection";
import LandingPage from "@/features/landing/pages/LandingPage";
import { useRoutes } from "react-router-dom"


const AppRoutes = () => {
   const routes = useRoutes([
    {
      path: "/",
      element: <LandingPage/>

    },

    {
      path: "/login",
      element: <LoginSection/>
    }
    
   ])

   return routes;
}

export default AppRoutes