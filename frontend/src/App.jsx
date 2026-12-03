import React from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import DashBoard from "./pages/DashBoard";
import Properties from "./components/Properties";
import AddProperty from "./components/AddProperty";
import Tenants from "./components/Tenants";
import Settings from "./components/Setting";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ErrorBoundary from "./components/ErrorBoundary";

import { Routes, Route } from "react-router-dom";

const App = () => {
    return (
        <>
            <Navbar />

            <div className="flex">
                <Sidebar />

                <ErrorBoundary>
                    <Routes>
                        <Route path="/" element={<DashBoard />} />
                        <Route path="/properties" element={<Properties />} />
                        <Route path="/add-property" element={<AddProperty />} />
                        <Route path="/tenants" element={<Tenants />} />
                        <Route path="/settings" element={<Settings />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                    </Routes>
                </ErrorBoundary>
            </div>

            <Footer />
        </>
    );
};

export default App;