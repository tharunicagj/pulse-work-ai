import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerTenant } from "../services/TenantApi";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Registration function
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            const response = await registerTenant(form);

            setMessage(response.message || "Registration successful!");

            setForm({
                name: "",
                email: "",
                phone: "",
                password: ""
            });

            // Navigate to Login after successful registration
            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

            <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

                {/* LEFT SIDE - PROPERTY IMAGE */}

                <div className="relative min-h-[300px] md:min-h-[700px]">

                    <img
                        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
                        alt="Beautiful modern house"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-slate-950/50"></div>

                    <div className="absolute top-8 left-8 text-white">

                        <h1 className="text-3xl font-bold tracking-wide">
                            RentEasy<span className="text-sky-400">.</span>
                        </h1>

                    </div>

                    <div className="absolute bottom-12 left-8 right-8 text-white">

                        <p className="text-sky-300 font-semibold tracking-widest uppercase text-sm mb-3">
                            Find Your Perfect Space
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
                            Your Dream Home
                            <br />
                            Starts Here.
                        </h2>

                        <p className="text-gray-200 text-base leading-relaxed">
                            Discover comfortable spaces, manage your
                            rentals, and make your property journey
                            easier with RentEasy.
                        </p>

                    </div>

                </div>


                {/* RIGHT SIDE - REGISTRATION FORM */}

                <div className="flex items-center justify-center p-7 md:p-12">

                    <div className="w-full max-w-md">

                        <div className="mb-8">

                            <p className="text-sky-600 font-semibold text-sm uppercase tracking-widest mb-2">
                                Welcome to RentEasy
                            </p>

                            <h2 className="text-3xl font-bold text-slate-800 mb-3">
                                Create Account
                            </h2>

                            <p className="text-gray-500">
                                Register today and get started with
                                your rental journey.
                            </p>

                        </div>


                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* NAME */}

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={form.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                                    required
                                />
                            </div>


                            {/* EMAIL */}

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                                    required
                                />
                            </div>


                            {/* PHONE */}

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Enter your phone number"
                                    value={form.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                                    required
                                />
                            </div>


                            {/* PASSWORD */}

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Password
                                </label>

                                <div className="relative">

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Create a password"
                                        value={form.password}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                                        required
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-3 text-sm font-medium text-sky-600"
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>

                                </div>
                            </div>


                            {/* REGISTER BUTTON */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-slate-900 hover:bg-sky-600 text-white font-semibold py-3.5 rounded-xl transition duration-300 shadow-lg disabled:opacity-60"
                            >
                                {loading ? "Creating Account..." : "Create Account →"}
                            </button>


                            {/* SUCCESS / ERROR MESSAGE */}

                            {message && (
                                <p
                                    className={`text-center text-sm font-medium ${
                                        message.toLowerCase().includes("success")
                                            ? "text-green-600"
                                            : "text-red-500"
                                    }`}
                                >
                                    {message}
                                </p>
                            )}

                        </form>


                        {/* LOGIN LINK */}

                        <div className="mt-7 text-center">

                            <p className="text-gray-500 text-sm">
                                Already have an account?{" "}

                                <Link
                                    to="/login"
                                    className="text-sky-600 font-bold hover:text-sky-800"
                                >
                                    Login
                                </Link>

                            </p>

                        </div>


                        <p className="text-center text-xs text-gray-400 mt-8">
                            © 2026 RentEasy. All rights reserved.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Register;
