import React from "react";
import { useNavigate } from "react-router-dom";

const CreateNewUser = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/add-complaint");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-100 px-4 py-10">
      <div className="w-full max-w-5xl bg-white p-10 rounded-3xl shadow-2xl">
        <h1 className="text-4xl font-extrabold text-yellow-600 text-center mb-10">
          Create New User
        </h1>

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Row 1: Name + Email */}
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-full">
              <label
                htmlFor="name"
                className="block font-semibold text-gray-700 mb-2"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Enter full name"
                required
                className="w-full px-5 py-3 border border-yellow-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            <div className="w-full">
              <label
                htmlFor="email"
                className="block font-semibold text-gray-700 mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter email address"
                required
                className="w-full px-5 py-3 border border-yellow-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
          </div>

          {/* Row 2: Phone + Username */}
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-full">
              <label
                htmlFor="phone"
                className="block font-semibold text-gray-700 mb-2"
              >
                Phone
              </label>
              <input
                type="tel"
                pattern="[0-9]{10}"
                maxLength="10"
                placeholder="Enter 10-digit phone number"
                required
                className="w-full px-5 py-3 border border-yellow-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            <div className="w-full">
              <label
                htmlFor="username"
                className="block font-semibold text-gray-700 mb-2"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                placeholder="Enter username"
                required
                className="w-full px-5 py-3 border border-yellow-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
          </div>

          {/* Row 3: Password */}
          <div className="w-full">
            <label
              htmlFor="password"
              className="block font-semibold text-gray-700 mb-2"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter password"
              required
              className="w-full px-5 py-3 border border-yellow-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Row 4: OTP */}
          <div className="w-full">
            <label
              htmlFor="otp"
              className="block font-semibold text-gray-700 mb-2"
            >
              OTP
            </label>
            <input
              type="number"
              id="otp"
              maxLength={4}
              placeholder="Enter 4 digit OTP"
              required
              className="w-full px-5 py-3 border border-yellow-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <p className="text-sm text-gray-500 mt-1">
              * OTP has been sent to your mobile number
            </p>
          </div>

          {/* Submit */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold text-xl px-10 py-3 rounded-xl transition-all duration-200"
            >
              Create Account
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          * All fields are required
        </p>
        </div>
       
    </div>
    
  );
};

export default CreateNewUser;
