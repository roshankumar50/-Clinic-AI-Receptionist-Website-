// Optional Node/Express backend starter.
// Install: npm install express cors googleapis dotenv
// Then connect POST /api/appointments to Google Calendar.
//
// This starter intentionally does NOT contain real Google credentials.
// Create a .env file with your calendar configuration before enabling booking.

const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.get("/api/health", (req,res)=>res.json({ok:true}));

app.post("/api/appointments", async (req,res)=>{
  const {name, phone, email, service, date, time} = req.body;
  if(!name || !phone || !email || !service || !date || !time)
    return res.status(400).json({ok:false,error:"Missing required fields"});
  // TODO: Check Google Calendar availability and create an event here.
  res.json({
    ok:true,
    demo:true,
    message:"Validated appointment request. Connect Google Calendar in this endpoint to create a real event.",
    appointment:{name,phone,email,service,date,time}
  });
});

const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>console.log(`Clinic website running at http://localhost:${PORT}`));
