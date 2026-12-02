import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider} from "react-router";
import App from "./components/App";
import Profile from "./components/Profile";
import Spinach from "./components/Spinach";
import Popeye from "./components/Popeye";
import DefaultProfile from "./components/DefaultProfile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "profile",
    element: <Profile />,
    children: [
      {index: true, element:<DefaultProfile/>},
        {path: "Spinach", element:<Spinach />},
        {path:"Popeye" , element:<Popeye />}
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
