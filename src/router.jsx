import { createBrowserRouter } from "react-router-dom"
import Layout from "./components/layout/Layout"
import About from "./pages/About"
import Home from "./pages/Home"
import Admin from "./pages/Admin"
import Post from "./pages/Post"
import Notfound from "./pages/Notfound"
import About2 from "./pages/About2"
import Lalafo from "./pages/Lalafo"
import Ozon from "./pages/Ozon"
import Ozon2 from "./pages/Ozon2"

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "",
                element: <Home />

            },
            {
                path: "about",
                element: <About />,
                children: [
                    {
                        path: "post",
                        element: <Post />
                    }
                ]

            },
            {
                path: "*",
                element: <Notfound />
            },
            {
                path: "about2/:id",
                element: <About2 />
            },
            {
                path: "lalafo/:id",
                element: <Lalafo />
            },
            {
                path: "/ozon",
                element: <Ozon />
            },
            {
                path: "ozon2/:id",
                element: <Ozon2 />
            },


        ]
    },
    {
        path: "/admin",
        element: <Admin />
    }
])
export default myRouter