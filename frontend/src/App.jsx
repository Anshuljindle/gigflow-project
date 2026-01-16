import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateGig from "./pages/CreateGig";
import Dashboard from "./pages/Dashboard";
import Gigs from "./pages/Gigs";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/register" />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/create-gig" element={<CreateGig />} />
      
<Route path="/gigs" element={<Gigs />} />

    </Routes>
  );
}

export default App;
