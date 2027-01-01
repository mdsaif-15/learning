import { createBrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import AllCourses from "./pages/AllCourses.jsx";
import Ai from "./pages/Ai.jsx";
import Web from "./pages/Web.jsx";

const routes = createBrowserRouter([
    {
        path: "*",
        element: <h1> 404 Page Not Found</h1>
    }, {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />
            }, {
                path: "/about",
                element: <About />
            }, {
                path: "/course",
                element: <AllCourses />,
                children: [
                    {
                        path: "ai",
                        element: <Ai />
                    },{
                        path: "web",
                        element: <Web />
                    }
                ]
            }

        ]
    }
])

export default routes