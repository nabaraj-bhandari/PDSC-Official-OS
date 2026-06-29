import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./App.tsx";
import NotFound from "./pages/NotFound.tsx";
import CodeOfConduct from "./pages/code_of_conduct/codeOfConduct.tsx";
import GeneralMembersFormPage from "./pages/general_member_form/general_Member_Form.tsx";

import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App moveToSection={"section1"} />,
  },
  {
    path: "/code-of-conduct",
    element: <CodeOfConduct />,
  },
  {
    path: "/general-member",
    element: <GeneralMembersFormPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
