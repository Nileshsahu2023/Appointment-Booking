import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import { useNavigate } from "react-router-dom";


const Admin = () => {
  const [view, setView] = useState("hospital");
  const [hospitals, setHospitals] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();


  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    phone: "",
    website: "",
  });

  const [doctorData, setDoctorData] = useState({
    hid: "",
    name: "",
    email: "",
    pass: "",
    addr: "",
    dob: "",
    gender: "",
    specialisation: "",
    institute: "",
    degree: "",
    phone: "",
    fees: "",
  });

  useEffect(() => {
    fetchHospitals();
    fetchDoctors();
  }, []);

  const fetchHospitals = async () => {
    try {
      const res = await axios.get("http://localhost:5000/hospitals");
      setHospitals(res.data);
    } catch (err) {
      console.error("Error fetching hospitals:", err);
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/doctors");
      setDoctors(res.data);
    } catch (err) {
      console.error("Error fetching doctors:", err);
    }
  };

  const handleHospitalChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

const handleDoctorChange = (e) => {
  const { name, value } = e.target;

  setDoctorData((prev) => {
    const newData = { ...prev, [name]: value };

    // Auto-fill email if typing the name AND email is empty or matches the auto-generated pattern
    if (name === "name" && (!prev.email || prev.email.endsWith("@gmail.com"))) {
      const emailName = value.replace(/\s+/g, "").toLowerCase(); // remove spaces & lowercase
      newData.email = emailName + "@gmail.com";
    }

    return newData;
  });
};




  const addHospital = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/hospitals", formData);
      setFormData({ name: "", address: "", email: "", phone: "", website: "" });
      fetchHospitals();
    } catch (err) {
      console.error("Error adding hospital:", err);
    }
  };

  const addDoctor = async (e) => {
  e.preventDefault();

  // Ensure HID is a number
  const payload = {
    ...doctorData,
    hid: Number(doctorData.hid),
  };

  try {
    await axios.post("http://localhost:5000/doctors", payload);

    // Reset form
    setDoctorData({
      hid: "",
      name: "",
      email: "",
      pass: "",
      addr: "",
      dob: "",
      gender: "",
      specialisation: "",
      institute: "",
      degree: "",
      phone: "",
      fees: "",
    });

    fetchDoctors(); // Refresh list
  } catch (err) {
    console.error("Error adding doctor:", err.response?.data || err.message);
    alert(err.response?.data?.error || "Failed to add doctor");
  }
};

  const deleteHospital = async (id) => {
    await axios.delete(`http://localhost:5000/hospitals/${id}`);
    fetchHospitals();
  };

  const deleteDoctor = async (id) => {
    await axios.delete(`http://localhost:5000/doctors/${id}`);
    fetchDoctors();
  };

  return (
    <>
      <Header />
      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
  <h1 className="text-2xl font-bold">Admin Panel</h1>
  <button
    onClick={() => {
      sessionStorage.removeItem("user");
      sessionStorage.setItem("isLoggedIn", "false");
      navigate("/"); // Redirect to home page
    }}
    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
  >
    Sign Out
  </button>
</div>

        <div className="mb-4 flex gap-4">
          <button
            onClick={() => setView("hospital")}
            className={`${view === "hospital" ? "bg-blue-500 text-white" : "bg-gray-200"} px-4 py-2 rounded`}
          >
            Hospital
          </button>
          <button
            onClick={() => setView("doctor")}
            className={`${view === "doctor" ? "bg-blue-500 text-white" : "bg-gray-200"} px-4 py-2 rounded`}
          >
            Doctor
          </button>
        </div>

        {view === "hospital" ? (
          <>
            <h2 className="text-xl mb-2">Hospital List</h2>
            <table className="w-full border border-gray-400 border-collapse text-left mb-4">
              <thead>
                <tr>
                  <th className="border border-gray-400 p-2">HID</th>
                  <th className="border border-gray-400 p-2">Name</th>
                  <th className="border border-gray-400 p-2">Address</th>
                  <th className="border border-gray-400 p-2">Email</th>
                  <th className="border border-gray-400 p-2">Phone</th>
                  <th className="border border-gray-400 p-2">Website</th>
                  <th className="border border-gray-400 p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {hospitals.map((h) => (
                  <tr key={h.HID}>
                    <td className="border border-gray-300 p-2">{h.HID}</td>
                    <td className="border border-gray-300 p-2">{h.NAME}</td>
                    <td className="border border-gray-300 p-2">{h.ADDR}</td>
                    <td className="border border-gray-300 p-2">{h.EMAIL}</td>
                    <td className="border border-gray-300 p-2">{h.PHONE}</td>
                    <td className="border border-gray-300 p-2">{h.WEBSITE}</td>
                    <td className="border border-gray-300 p-2">
                      <button
                        onClick={() => deleteHospital(h.HID)}
                        className="bg-red-500 text-white px-2 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h2 className="text-xl mb-2">Add Hospital</h2>
            <form onSubmit={addHospital} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(formData).map(([key, value]) => (
                  <input
                    key={key}
                    name={key}
                    value={value}
                    onChange={handleHospitalChange}
                    placeholder={key}
                    className="border p-2 w-full"
                    required={["name", "email", "phone"].includes(key)}
                  />
                ))}
              </div>
              <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                Add Hospital
              </button>
            </form>
          </>
        ) : (
          <>
            <h2 className="text-xl mb-2">Doctor List</h2>
            <table className="w-full border border-gray-400 border-collapse text-left mb-4">
              <thead>
                <tr>
                  <th className="border border-gray-400 p-2">DID</th>
                  <th className="border border-gray-400 p-2">HID</th>
                  <th className="border border-gray-400 p-2">Name</th>
                  <th className="border border-gray-400 p-2">Email</th>
                  <th className="border border-gray-400 p-2">Specialisation</th>
                  <th className="border border-gray-400 p-2">Phone</th>
                  <th className="border border-gray-400 p-2">Fees</th>
                  <th className="border border-gray-400 p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((d) => (
                  <tr key={d.DID}>
                    <td className="border border-gray-300 p-2">{d.DID}</td>
                    <td className="border border-gray-300 p-2">{d.HID}</td>
                    <td className="border border-gray-300 p-2">{d.NAME}</td>
                    <td className="border border-gray-300 p-2">{d.EMAIL}</td>
                    <td className="border border-gray-300 p-2">{d.SPECIALISATION}</td>
                    <td className="border border-gray-300 p-2">{d.PHONE}</td>
                    <td className="border border-gray-300 p-2">{d.FEES}</td>
                    <td className="border border-gray-300 p-2">
                      <button
                        onClick={() => deleteDoctor(d.DID)}
                        className="bg-red-500 text-white px-2 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h2 className="text-xl mb-2">Add Doctor</h2>
            <form onSubmit={addDoctor} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(doctorData).map(([key, value]) => (
                  <input
                    key={key}
                    name={key}
                    value={value}
                    onChange={handleDoctorChange}
                    placeholder={key.toUpperCase()}
                    className="border p-2 w-full"
                    required={["hid", "name", "specialisation", "phone"].includes(key)}
                  />
                ))}
              </div>
              <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                Add Doctor
              </button>
            </form>
          </>
        )}
      </div>
    </>
  );
};

export default Admin;
