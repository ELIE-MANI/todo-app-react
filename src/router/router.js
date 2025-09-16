import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import About from "../pages/About";
import CreatePage from "../pages/CreatePage";

const router = createBrowserRouter([
  {
    path: '/',
    Component: HomePage,
  },

  {
    path: '/about',
    Component: About,
  },
  {
    path: '/create',
    Component: CreatePage,
  }
])

export default router;