import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import logo from "../assets/images/logo.png"; // Default logo
import { useNavigate } from "react-router-dom";

const FindADoctor = () => {
  const [hospitals, setHospitals] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [searchType, setSearchType] = useState("hospital");
  const [doctorSearchField, setDoctorSearchField] = useState("name");
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchHospitals();
    fetchDoctors();
  }, []);

  const fetchHospitals = async () => {
    try {
      const res = await axios.get("http://localhost:5000/hospitals");
      setHospitals(res.data);
    } catch (error) {
      console.error("Error fetching hospitals", error);
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/doctors");
      setDoctors(res.data);
    } catch (error) {
      console.error("Error fetching doctors", error);
    }
  };

// Filtering
const filteredHospitals = hospitals.filter((hospital) =>
  (hospital?.NAME || "").toLowerCase().includes(searchQuery.toLowerCase())
);

const filteredDoctors = doctors.filter((doctor) => {
  if (doctorSearchField === "name") {
    return (doctor?.NAME || "").toLowerCase().includes(searchQuery.toLowerCase());
  } else if (doctorSearchField === "specialisation") {
    return (doctor?.SPECIALISATION || "").toLowerCase().includes(
      searchQuery.toLowerCase()
    );
  }
  return true;
});


  // Helper: robust hospital name lookup
  const getHospitalName = (hid) => {
    const hidNum = Number(hid);
    const hospital = hospitals.find((h) => Number(h.HID) === hidNum);
    return hospital ? hospital.NAME : "Unknown Hospital";
  };

  // Navigate to the hospital's doctors page (shared behavior)
  const goToHospitalDoctors = (hid) => {
    if (!hid) return;
    navigate(`/doctors/${hid}`);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-[#F4F6F8] to-[#E0F7FA] px-4 py-10">
        <h2 className="text-3xl font-bold text-center mb-8 text-[#333]">
          {searchType === "hospital" ? "Find a Hospital" : "Find a Doctor"}
        </h2>

        {/* Toggle */}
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

        {/* Search */}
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

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {searchType === "hospital" ? (
            filteredHospitals.length === 0 ? (
              <p className="col-span-full text-center text-gray-500">
                No hospitals found.
              </p>
            ) : (
              filteredHospitals.map((hospital) => (
                <div
                  key={hospital.HID}
                  className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center text-center relative"
                >
                  {/* HID badge */}
                  <span className="absolute top-2 left-2 bg-gray-200 text-gray-800 text-sm font-medium px-2 py-1 rounded-md shadow">
                    {hospital.HID}
                  </span>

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
                    onClick={() => goToHospitalDoctors(hospital.HID)}
                    className="mt-4 px-4 py-2 bg-[#30C48D] text-white rounded-lg hover:bg-[#28a678]"
                  >
                    View Details
                  </button>
                </div>
              ))
            )
          ) : filteredDoctors.length === 0 ? (
            <p className="col-span-full text-center text-gray-500">
              No doctors found.
            </p>
          ) : (
            filteredDoctors.map((doctor) => (
              <div
                key={doctor.DID}
                className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center text-center relative"
              >
                {/* DID badge */}
                <span className="absolute top-2 left-2 bg-green-200 text-green-800 text-sm font-medium px-2 py-1 rounded-md shadow">
                  {doctor.DID}
                </span>

                <img
                  src={logo}
                  alt={doctor.NAME}
                  className="w-24 h-24 object-cover rounded-md mb-4"
                />

                {/* Title order based on search mode */}
                {doctorSearchField === "specialisation" ? (
                  <>
                    <h3 className="text-xl font-bold text-[#333]">
                      {doctor.SPECIALISATION}
                    </h3>
                    <p className="text-md text-gray-700">{doctor.NAME}</p>
                  </>
                ) : (
                  <>
                    <h3 className="text-xl font-bold text-[#333]">
                      {doctor.NAME}
                    </h3>
                    <p className="text-md text-gray-700">
                      {doctor.SPECIALISATION}
                    </p>
                  </>
                )}

                {/* Hospital name (clickable to hospital doctors page) */}
                <button
                  type="button"
                  onClick={() => goToHospitalDoctors(doctor.HID)}
                  className="text-sm text-gray-700 mt-2 underline"
                  title="View all doctors at this hospital"
                >
                  Hospital: {getHospitalName(doctor.HID)}
                </button>

                <p className="text-sm text-gray-500">{doctor.EMAIL}</p>
                <p className="text-sm text-gray-500">{doctor.PHONE}</p>

                {/* View Details -> go to the hospital's doctors list */}
                <button
                  onClick={() => goToHospitalDoctors(doctor.HID)}
                  className="mt-4 px-4 py-2 bg-[#3F8EFC] text-white rounded-lg hover:bg-[#3370d4]"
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
