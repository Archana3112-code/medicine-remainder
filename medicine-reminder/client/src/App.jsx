import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AddMedicine from "./pages/AddMedicine.jsx";
import EditMedicine from "./pages/EditMedicine.jsx";

function App() {
  const location = useLocation();

  // Login and Register use their own full-screen layout (no top bar, no footer)
  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";

  return (
    <>
      {!isAuthPage && <Navbar />}

      <main className={isAuthPage ? "" : "container"}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* These pages need login */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-medicine"
            element={
              <ProtectedRoute>
                <AddMedicine />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-medicine/:id"
            element={
              <ProtectedRoute>
                <EditMedicine />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<p className="muted">Page not found.</p>} />
        </Routes>
      </main>

      {!isAuthPage && (
        <footer className="footer">
          Student project. Not a real medical product. Sample data only.
        </footer>
      )}
    </>
  );
}

export default App;
