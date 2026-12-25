import {createBrowserRouter} from "react-router"
import MainLayout from "./layout/MainLayout"
import NotFound from "./NotFound"
import Home from "./pages/Home"
import Listing from "./pages/Listing"
export const router = createBrowserRouter([
    {
        path:'/',
        element:<MainLayout></MainLayout>,
        erorrElement:<NotFound></NotFound>,
        children:[
            {
                index:true,element:<Home/>
            },
            {
                path:'listing',element:<Listing/>
            }
        ]

    }
])
