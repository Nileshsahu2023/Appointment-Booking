import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const Appointment = () => {
  const { hid } = useParams();
  const [hospital, setHospital] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Add to Cart
  const addToCart = (doctor) => {
    let updatedCart = [...cart];
    const exists = updatedCart.some((doc) => doc.DID === doctor.DID);

    if (!exists) {
      updatedCart.push(doctor);
      setCart(updatedCart);
      localStorage.setItem("appointmentCart", JSON.stringify(updatedCart));
      alert(`${doctor.NAME} added to appointment cart`);
    } else {
      alert(`${doctor.NAME} is already in the cart`);
    }
  };

  useEffect(() => {
    const fetchHospitalAndDoctors = async () => {
      try {
        // Get hospital info
        const hospitalRes = await axios.get(`http://localhost:5000/hospitals/${hid}`);
        setHospital(hospitalRes.data);

        // Get doctors for this hospital
        const doctorsRes = await axios.get(`http://localhost:5000/doctors/hospital/${hid}`);
        setDoctors(doctorsRes.data);

        // Get cart from localStorage
        const savedCart = JSON.parse(localStorage.getItem("appointmentCart")) || [];
        setCart(savedCart);

        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch data", err);
        setLoading(false);
      }
    };

    fetchHospitalAndDoctors();
  }, [hid]);

  if (loading) return <p>Loading...</p>;
  if (!hospital) return <p>Hospital not found.</p>;

  // Calculate total fees
  const totalFees = cart.reduce((sum, doc) => sum + (doc.FEES || 0), 0);

  return (
    <div className="p-5">
      <h2 className="text-2xl font-semibold mb-6">🛒 Appointment Booking</h2>

      {/* Hospital Info */}
      <div className="bg-white shadow-md rounded p-4 mb-6">
        <h3 className="text-xl font-bold mb-2">🏥 Hospital</h3>
        <p><strong>Name:</strong> {hospital.NAME}</p>
        <p><strong>Address:</strong> {hospital.ADDR}</p>
        <p><strong>Email:</strong> {hospital.EMAIL}</p>
        <p><strong>Phone:</strong> {hospital.PHONE}</p>
      </div>

      {/* Doctor List */}
      <div className="bg-white shadow-md rounded p-4 mb-6">
        <h3 className="text-xl font-bold mb-4">👨‍⚕️ Available Doctors</h3>
        {doctors.map((doc) => (
          <div key={doc.DID} className="border-b pb-3 mb-3">
            <p><strong>Name:</strong> {doc.NAME}</p>
            <p><strong>Specialisation:</strong> {doc.SPECIALISATION}</p>
            <p><strong>Phone:</strong> {doc.PHONE}</p>
            <p><strong>Fees:</strong> ₹{doc.FEES}</p>
            <button
              onClick={() => addToCart(doc)}
              className="bg-blue-500 text-white px-3 py-1 rounded mt-2"
            >
              ➕ Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Cart Section */}
      <div className="bg-white shadow-md rounded p-4">
        <h3 className="text-xl font-bold mb-4">🛍️ Selected Doctors</h3>
        {cart.length === 0 ? (
          <p>No doctors selected yet.</p>
        ) : (
          <>
            {cart.map((doc) => (
              <div key={doc.DID} className="border-b pb-3 mb-3">
                <p><strong>Name:</strong> {doc.NAME}</p>
                <p><strong>Specialisation:</strong> {doc.SPECIALISATION}</p>
                <p><strong>Fees:</strong> ₹{doc.FEES}</p>
              </div>
            ))}
            <h3 className="text-lg font-bold mt-4">💰 Total Fees: ₹{totalFees}</h3>
          </>
        )}
      </div>
    </div>
  );
};

export default Appointment;
