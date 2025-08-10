import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import logo from "../assets/images/logo.png"; // Default logo
import { useNavigate } from "react-router-dom"; // ✅ For navigation

const FindADoctor = () => {
  const [hospitals, setHospitals] = useState([]);
  const [searchType, setSearchType] = useState("hospital");
  const [doctorSearchField, setDoctorSearchField] = useState("name");
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate(); // ✅ hook for navigation

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals = async () => {
    try {
      const res = await axios.get("http://localhost:5000/hospitals");
      setHospitals(res.data);
    } catch (error) {
      console.error("Error fetching hospitals", error);
    }
  };

  const filteredHospitals = hospitals.filter((hospital) => {
    if (searchType === "hospital") {
      return hospital.NAME.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  return (
    <>
      <Header />
      <div className="min-h-screen bg-[#F4F6F8] px-4 py-10">
        <h2 className="text-3xl font-bold text-center mb-8 text-[#333]">
          Find a Hospital
        </h2>

        {/* 🔘 Toggle Buttons */}
        <div className="flex flex-wrap gap-4 justify-center sm:justify-end items-center mb-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchType("hospital")}
              className={`px-3 py-1 rounded ${
                searchType === "hospital"
                  ? "bg-[#3F8EFC] text-white"
                  : "bg-gray-200"
              }`}
            >
              Hospital
            </button>
            <button
              onClick={() => setSearchType("doctor")}
              className={`px-3 py-1 rounded ${
                searchType === "doctor"
                  ? "bg-[#3F8EFC] text-white"
                  : "bg-gray-200"
              }`}
            >
              Doctor
            </button>
          </div>

          {searchType === "doctor" && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setDoctorSearchField("name")}
                className={`px-2 py-1 text-sm rounded ${
                  doctorSearchField === "name"
                    ? "bg-[#30C48D] text-white"
                    : "bg-gray-200"
                }`}
              >
                Name
              </button>
              <button
                onClick={() => setDoctorSearchField("specialisation")}
                className={`px-2 py-1 text-sm rounded ${
                  doctorSearchField === "specialisation"
                    ? "bg-[#30C48D] text-white"
                    : "bg-gray-200"
                }`}
              >
                Specialisation
              </button>
            </div>
          )}
        </div>

        {/* 🔍 Search Bar */}
        <div className="flex justify-end mb-6">
          <input
            type="text"
            placeholder={`Search ${
              searchType === "hospital" ? "hospital" : doctorSearchField
            }`}
            className="px-4 py-2 border rounded-md w-full sm:w-80"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* 🏥 Hospital Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHospitals.length === 0 ? (
            <p className="col-span-full text-center text-gray-500">
              No hospitals found.
            </p>
          ) : (
            filteredHospitals.map((hospital) => (
              <div
                key={hospital.HID}
                className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center text-center"
              >
                <img
                  src={logo}
                  alt={hospital.NAME}
                  className="w-24 h-24 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold text-[#333]">
                  {hospital.NAME}
                </h3>
                <p className="text-sm text-gray-500">{hospital.ADDR}</p>
                <p className="text-sm text-gray-500">{hospital.EMAIL}</p>
                <p className="text-sm text-gray-500">{hospital.PHONE}</p>
                <a
                  href={hospital.WEBSITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#3F8EFC] underline mt-1"
                >
                  Visit Website
                </a>
                <button
                  onClick={() => navigate(`/doctors/${hospital.HID}`)} // ✅ navigate to doctor page
                  className="mt-4 px-4 py-2 bg-[#30C48D] text-white rounded-lg hover:bg-[#28a678]"
                >
                  View Details
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default FindADoctor;
