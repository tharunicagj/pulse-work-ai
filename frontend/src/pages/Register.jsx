import { useState } from "react";
import { registerTenant } from "../services/TenantApi";

function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await registerTenant(form);

            setMessage(response.message || "Tenant registered successfully!");

            setForm({
                name: "",
                email: "",
                phone: "",
                password: ""
            });

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Registration failed"
            );
        }
    };

    return (
        <div className="w-full min-h-screen flex items-center justify-center bg-gray-100 p-6">

            <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">

                <h2 className="text-3xl font-bold text-center text-blue-700 mb-2">
                    RentEasy
                </h2>

                <h3 className="text-xl font-semibold text-center mb-6">
                    Tenant Registration
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block mb-1 font-medium">
                            Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter Name"
                            value={form.name}
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter Email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            name="phone"
                            placeholder="Enter Phone Number"
                            value={form.phone}
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter Password"
                            value={form.password}
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-lg"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold p-3 rounded-lg cursor-pointer"
                    >
                        Register
                    </button>

                    {message && (
                        <p className="text-center text-green-600 font-medium">
                            {message}
                        </p>
                    )}

                </form>

            </div>
        </div>
    );
}

export default Register;