import LoginSection from "@/features/auth/pages/LoginSection";
import LandingPage from "@/features/landing/pages/LandingPage";
import PosTerminalPage from "@/features/pos/pages/PosTerminalPage";
import MainLayouts from "@/layouts/MainLayouts";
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
    },

    {
      path: "/cashier",
      element: <MainLayouts/>,
      children: [
        {
          index: true, element: <PosTerminalPage/>
        }
      ]
    }
    
   ])

   return routes;
}

export default AppRoutes