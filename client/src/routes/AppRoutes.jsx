import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";

import Dashboard from "../pages/Dashboard";
import ReportItem from "../pages/ReportItem";
import ItemDetails from "../pages/ItemDetails";
import MyRequests from "../pages/MyRequests";
import ClaimsForMyItems from "../pages/ClaimsForMyItems";
import MyItems from "../pages/MyItems";
import MainLayout from "../layouts/MainLayout";
import Profile from "../pages/Profile";
import EditItem from "../pages/EditItem";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Pages without Navbar */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Pages with Navbar */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/report" element={<ReportItem />} />
          <Route path="/items/:id" element={<ItemDetails />} />
          <Route path="/edit-item/:id" element={<EditItem />} />
          <Route path="/my-items" element={<MyItems />} />
          <Route path="/my-requests" element={<MyRequests />} />
          <Route
            path="/claims-on-my-items"
            element={<ClaimsForMyItems />}
          />
           <Route path="/profile" element={<Profile />} />
        </Route>
       
        

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;