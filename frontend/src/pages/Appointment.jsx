// src/pages/Appointment.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const Appointment = () => {
  const { hid, did } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [hospital, setHospital] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctorAndHospital = async () => {
      try {
        const [doctorRes, hospitalRes] = await Promise.all([
          axios.get(`http://localhost:5000/doctors/by-id/${did}`),
          axios.get(`http://localhost:5000/hospitals/${hid}`),
        ]);

        setDoctor(doctorRes.data);
        setHospital(hospitalRes.data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch doctor or hospital", err);
        setLoading(false);
      }
    };

    fetchDoctorAndHospital();
  }, [hid, did]);

  if (loading) return <p>Loading...</p>;
  if (!doctor || !hospital) return <p>Doctor or Hospital not found</p>;

  return (
    <div className="p-5">
      <h2 className="text-2xl font-semibold mb-4">Book Appointment</h2>
      <div className="bg-white shadow-md rounded p-4 mb-6">
        <h3 className="text-xl font-bold mb-2">Doctor Details</h3>
        <p><strong>Name:</strong> {doctor.NAME}</p>
        <p><strong>Specialisation:</strong> {doctor.SPECIALISATION}</p>
        <p><strong>Phone:</strong> {doctor.PHONE}</p>
        <p><strong>Fees:</strong> ₹{doctor.FEES}</p>
      </div>
      <div className="bg-white shadow-md rounded p-4">
        <h3 className="text-xl font-bold mb-2">Hospital Details</h3>
        <p><strong>Name:</strong> {hospital.NAME}</p>
        <p><strong>Address:</strong> {hospital.ADDR}</p>
        <p><strong>Email:</strong> {hospital.EMAIL}</p>
        <p><strong>Phone:</strong> {hospital.PHONE}</p>
      </div>
    </div>
  );
};

export default Appointment;
