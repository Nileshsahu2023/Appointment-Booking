const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./db");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

/* ---------------------- HOSPITAL ROUTES ---------------------- */

// Get all hospitals
app.get("/hospitals", (req, res) => {
  db.query("SELECT * FROM hospital", (err, result) => {
    if (err) return res.status(500).send("Database error");
    res.json(result);
  });
});

// Add hospital
app.post("/hospitals", (req, res) => {
  const { name, address, email, phone, website } = req.body;
  db.query(
    `INSERT INTO hospital (NAME, ADDR, EMAIL, PHONE, WEBSITE) VALUES (?, ?, ?, ?, ?)`,
    [name, address, email, phone, website],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Insert failed" });
      res.json({ message: "Hospital added", hid: result.insertId });
    }
  );
});

// Delete hospital
app.delete("/hospitals/:id", (req, res) => {
  db.query("DELETE FROM hospital WHERE HID = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: "Delete failed" });
    res.json({ message: "Hospital deleted" });
  });
});

/* ---------------------- DOCTOR ROUTES ---------------------- */

// Get all doctors
app.get("/doctors", (req, res) => {
  db.query("SELECT * FROM doctor", (err, result) => {
    if (err) return res.status(500).send("Database error");
    res.json(result);
  });
});

// Get doctor by ID ✅ This is the missing route
app.get("/doctors/:did", (req, res) => {
  db.query("SELECT * FROM doctor WHERE DID = ?", [req.params.did], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (result.length === 0) return res.status(404).json({ error: "Doctor not found" });
    res.json(result[0]);
  });
});

// Get doctors by hospital ID
app.get("/doctors/hospital/:hid", (req, res) => {
  db.query("SELECT * FROM doctor WHERE HID = ?", [req.params.hid], (err, result) => {
    if (err) return res.status(500).send("Database error");
    res.json(result);
  });
});

// Add doctor
app.post("/doctors", (req, res) => {
  const {
    hid, name, email, pass, addr, dob,
    gender, specialisation, institute, degree, phone, fees,
  } = req.body;

  const sql = `
    INSERT INTO doctor 
    (HID, NAME, EMAIL, PASS, ADDR, DOB, GENDER, SPECIALISATION, INSTITUTE, DEGREE, PHONE, FEES)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const values = [hid, name, email, pass, addr, dob, gender, specialisation, institute, degree, phone, fees];

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).json({ error: "Insert failed" });
    res.json({ message: "Doctor added", did: result.insertId });
  });
});

// Delete doctor
app.delete("/doctors/:id", (req, res) => {
  db.query("DELETE FROM doctor WHERE DID = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: "Delete failed" });
    res.json({ message: "Doctor deleted" });
  });
});

/* ---------------------- SERVE FRONTEND (PUT LAST) ---------------------- */
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "frontend", "build")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "build", "index.html"));
  });
}


/* ---------------------- START SERVER ---------------------- */
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
