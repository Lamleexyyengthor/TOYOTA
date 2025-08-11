import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "../layouut/Layout";
import Appointment from "../components/appointment/Appointment";
import Aprove from "../components/appointment/Aprove";
import Approval from "../components/appointment/Approval";
import Repair from "../components/appointment/Repair";
import Success from "../components/appointment/Success";
import Dashboard from "../components/dashboard/Dashboard";
import Carinfo from "../components/carinfomation/Carinfo";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/apm",
        element: <Appointment />,
        children: [
          {
            path: "approve",
            element: <Aprove />,
          },
          {
            path: "approval",
            element: <Approval />,
          },
          {
            path: "repair",
            element: <Repair />,
          },
          {
            path: "success",
            element: <Success />,
          },
        ],
      },
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/car-info",
        element: <Carinfo />,
      },
    ],
  },
]);

const Router = () => {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default Router;
