import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import Sales from "./pages/Sales";
import Users from "./pages/Users";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />

        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />

          <Route path="/products" element={
            <ProtectedRoute><Products /></ProtectedRoute>
          } />

          <Route path="/products/new" element={
            <ProtectedRoute role="admin">
              <AddProduct />
            </ProtectedRoute>
          } />

          <Route path="/sales" element={
            <ProtectedRoute><Sales /></ProtectedRoute>
          } />

          <Route path="/users" element={
            <ProtectedRoute role="admin">
              <Users />
            </ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
