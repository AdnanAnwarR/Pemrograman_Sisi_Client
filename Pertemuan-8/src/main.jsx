import React from "react";
import ReactDOM from "react-dom/client";
import {
  Navigate,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import "./App.css";

import AuthLayout from "@/pages/Auth/AuthLayout";
import AdminLayout from "@/pages/Admin/AdminLayout";
import ProtectedRoute from "@/pages/Admin/Components/ProtectedRoute";

import Login from "@/pages/Auth/Login/Login";
import Dashboard from "@/pages/Admin/Dashboard/Dashboard";
import Mahasiswa from "@/pages/Admin/Mahasiswa/Mahasiswa";
import MahasiswaDetail from "@/pages/Admin/MahasiswaDetail/MahasiswaDetail";
import PageNotFound from "@/pages/Error/PageNotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Login />,
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="dashboard" />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "mahasiswa",
        children: [
          { index: true, element: <Mahasiswa /> },
          { path: ":nim", element: <MahasiswaDetail /> },
        ],
        // element: <Mahasiswa />,
      },
      {
        path: "mahasiswa/:nim",
        element: <MahasiswaDetail />,
      },
    ],
  },
  {
    path: "*",
    element: <PageNotFound />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
