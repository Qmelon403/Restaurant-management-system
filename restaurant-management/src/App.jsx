
import { Routes, Route } from "react-router-dom"
import Account from "./pages/Account"
import Calculator from "./pages/Calculator"
import Dashboard from "./pages/Dashboard"
import Products from "./pages/Products"
import Layout from "./Layout"
import Login from "./components/Login"
import Register from "./components/register"
import Employee from "./pages/employee"
import EmployeeAccount from "./pages/employeeacnt"
import ProtectedRoute from "./components/protectedroute"
import { AuthProvider } from "./components/authcontext"

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
          <Route element={<Layout />}>
            <Route path="/Account" element={<Account />} />
            <Route path="/Dashboard" element={<Dashboard />} />
            <Route path="/Calculator" element={<Calculator />} />
            <Route path="/Products" element={<Products />} />
          </Route>
        </Route>
        <Route element={<ProtectedRoute allowedRoles={["Employee"]} />}>
          <Route element={<Layout />}>
            <Route path="/employee" element={<Employee />} />
            <Route path="/employeeacnt" element={<EmployeeAccount />} />
          </Route>
        </Route>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
