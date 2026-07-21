import Nav from "./components/Nav"

import Home from "./components/Home";
import Translater from "./components/Translater";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import StringGenerater from "./components/StringGenerater";

const router = createBrowserRouter([
  {
    path: "/",
    element: <><Nav /><Home /> </>,
  },
  {
    path: "/translater",
    element: <><Nav /><Translater /> </>,
  },
  {
    path: "/stringGenerater",
    element: <><Nav /><StringGenerater /> </>,
  },
],
  {
    basename: "/reactRouter",
  },
);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
