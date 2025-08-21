import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import { useNavigate } from "react-router-dom";

export default function DoctorProfile() {
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));

  const [formData, setFormData] = useState({
    NAME: "",
    DOB: "",
    PHONE: "",
    EMAIL: "",
    GENDER: "",
    ADDR: "",
    JOB: "",
    INSTITUTE: "",
    DEGREE: "",
    FEES: "",
  });

  useEffect(() => {
    if (!user || !user.did) return;

    const fetchData = async () => {
      try {
        const apptRes = await axios.get(`http://localhost:5000/appointments/doctor/${user.did}`);
        setAppointments(apptRes.data?.appointments || []);

        const doctorRes = await axios.get(`http://localhost:5000/doctors/${user.did}`);
        const data = doctorRes.data?.doctor || doctorRes.data;

        setFormData({
          NAME: data?.NAME || "",
          DOB: data?.DOB || "",
          PHONE: data?.PHONE || "",
          EMAIL: data?.EMAIL || "",
          GENDER: data?.GENDER || "",
          ADDR: data?.ADDR || "",
          JOB: data?.SPECIALISATION || "",
          INSTITUTE: data?.INSTITUTE || "",
          DEGREE: data?.DEGREE || "",
          FEES: data?.FEES || "",
        });
      } catch (err) {
        console.error("Error loading doctor data:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
  try {
    await axios.put(`http://localhost:5000/doctors/${user.did}`, formData);
    alert("Profile updated successfully!");
    sessionStorage.setItem("user", JSON.stringify({ ...user, ...formData }));
    setActiveTab("profile");
  } catch (err) {
    console.error("Update error:", err.response?.data || err.message);
    alert("Failed to update profile!");
  }
};



  const handleStatusChange = async (aid, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/appointments/status/${aid}`, { status: newStatus });
      setAppointments(
        appointments.map((appt) => (appt.AID === aid ? { ...appt, STATUS: newStatus } : appt))
      );
    } catch (err) {
      console.error("Failed to update status:", err);
      alert("Failed to update appointment status.");
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="p-6 text-gray-500">Loading profile...</div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-gray-100 p-6">
          <h2 className="text-xl font-bold mb-6">Dashboard</h2>
          <ul className="space-y-3">
            <li>
              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full text-left p-2 rounded ${
                  activeTab === "profile" ? "bg-blue-500 text-white" : "hover:bg-gray-200"
                }`}
              >
                Profile
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab("edit")}
                className={`w-full text-left p-2 rounded ${
                  activeTab === "edit" ? "bg-blue-500 text-white" : "hover:bg-gray-200"
                }`}
              >
                Edit Profile
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab("appointments")}
                className={`w-full text-left p-2 rounded ${
                  activeTab === "appointments" ? "bg-blue-500 text-white" : "hover:bg-gray-200"
                }`}
              >
                My Appointments
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  sessionStorage.removeItem("user");
                  sessionStorage.setItem("isLoggedIn", "false");
                  alert("You have been signed out successfully.");
                  navigate("/");
                }}
                className="w-full text-left p-2 rounded hover:bg-gray-200 text-red-600 font-semibold"
              >
                Sign Out
              </button>
            </li>
          </ul>
        </div>

        {/* Right Content */}
        <div className="flex-1 p-6">
          <h1 className="text-2xl font-bold mb-4">Doctor Profile</h1>

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="bg-white shadow rounded-xl p-6 max-w-2xl">
              <h2 className="text-xl font-semibold mb-4">Doctor Information</h2>
              <div className="grid grid-cols-2 gap-4 text-gray-700">
                <p><strong>Name:</strong> {formData.NAME}</p>
                <p><strong>DOB:</strong> {formData.DOB}</p>
                <p><strong>Gender:</strong> {formData.GENDER}</p>
                <p><strong>Phone:</strong> {formData.PHONE}</p>
                <p><strong>Email:</strong> {formData.EMAIL}</p>
                <p><strong>Specialisation:</strong> {formData.JOB}</p>
                <p><strong>Institute:</strong> {formData.INSTITUTE}</p>
                <p><strong>Degree:</strong> {formData.DEGREE}</p>
                <p><strong>Fees:</strong> ₹{formData.FEES}</p>
                <p className="col-span-2"><strong>Address:</strong> {formData.ADDR}</p>
              </div>
            </div>
          )}

          {/* Edit Tab */}
{activeTab === "edit" && (
  <div className="bg-white shadow rounded-xl p-6 max-w-2xl">
    <h2 className="text-xl font-semibold mb-4">Edit Profile</h2>
    <div className="grid grid-cols-2 gap-4">
      <input type="text" name="NAME" value={formData.NAME} onChange={handleChange} placeholder="Full Name" className="border p-2 rounded" />
      <input type="date" name="DOB" value={formData.DOB} onChange={handleChange} className="border p-2 rounded" />
      <input type="text" name="GENDER" value={formData.GENDER} onChange={handleChange} placeholder="Gender" className="border p-2 rounded" />
      <input type="text" name="PHONE" value={formData.PHONE} onChange={handleChange} placeholder="Phone" className="border p-2 rounded" />
      <input type="email" name="EMAIL" value={formData.EMAIL} onChange={handleChange} placeholder="Email" className="border p-2 rounded" />
      <input type="text" name="SPECIALISATION" value={formData.SPECIALISATION} onChange={handleChange} placeholder="Specialisation" className="border p-2 rounded" />
      <input type="text" name="INSTITUTE" value={formData.INSTITUTE} onChange={handleChange} placeholder="Institute" className="border p-2 rounded" />
      <input type="text" name="DEGREE" value={formData.DEGREE} onChange={handleChange} placeholder="Degree" className="border p-2 rounded" />
      <input type="number" name="FEES" value={formData.FEES} onChange={handleChange} placeholder="Fees" className="border p-2 rounded" />
      <textarea name="ADDR" value={formData.ADDR} onChange={handleChange} placeholder="Address" className="border p-2 rounded col-span-2" />
    </div>
    <button
      onClick={handleUpdate}
      className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
    >
      Save Changes
    </button>
  </div>
)}


          {/* Appointments */}
          {activeTab === "appointments" && (
            <div>
              <h2 className="text-xl font-semibold mt-6 mb-2">My Appointments</h2>
              {appointments.length > 0 ? (
                <table className="w-full border">
                  <thead>
                    <tr className="bg-gray-200">
                      <th className="border px-4 py-2">Patient</th>
                      <th className="border px-4 py-2">Hospital</th>
                      <th className="border px-4 py-2">Status</th>
                      <th className="border px-4 py-2">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appt, index) => (
                      <tr key={index}>
                        <td className="border px-4 py-2">{appt?.patient_name}</td>
                        <td className="border px-4 py-2">{appt?.hospital_name}</td>
                        <td className="border px-4 py-2">
                          <span className={`inline-block px-2 py-1 text-sm rounded ${
                            appt.STATUS === "Confirmed"
                              ? "bg-green-100 text-green-700"
                              : appt.STATUS === "Rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}>
                            {appt.STATUS}
                          </span>
                        </td>
                        <td className="border px-4 py-2">
                          {appt.STATUS === "Pending" ? (
                            <div className="flex space-x-2">
                              <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm" onClick={() => handleStatusChange(appt.AID, "Confirmed")}>Confirm</button>
                              <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm" onClick={() => handleStatusChange(appt.AID, "Rejected")}>Reject</button>
                            </div>
                          ) : (
                            <span className="text-gray-400 italic">No action</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-gray-500">No appointments found.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
