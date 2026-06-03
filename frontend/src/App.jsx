import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import PublicRoute from "./components/PublicRoute";
import Home from "./pages/Home";

export default function App() {

  return (
    <div>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />

        <Route path="/login" element={<Login />}/>

        <Route path="/signup" element={<Signup />}/>

        <Route path="/cart" element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route 
        path="/login" 
        element={
        <PublicRoute>
          <Login />
        </PublicRoute>
        }
        />
        
        <Route 
        path="/signup"
        element={ 
        <PublicRoute> 
          <Signup />
          </PublicRoute>
        }
       />

      </Routes>

    </div>
  );
}