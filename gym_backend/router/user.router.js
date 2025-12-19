const express=require('express')
const router=express.Router()
const Contact=require('../model/user/contact.js')
const Register=require("../model/user/signup.js")
const bcrypt=require('bcrypt')
const sendEmail=require('../middleware/email.js')

// ➕ Add contact message
router.post("/addcontact", async (req, res) => {
  try {
    const { name, email, subject, message,unreaded } = req.body;

    const newContact = new Contact({ name, email, subject, message,unreaded });
    await newContact.save();

    res.json({ success: true, message: "Message saved successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// 📌 Get all contact messages
router.get("/getcontacts", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ date: -1 });
    res.json(contacts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});
router.put("/readcontact/:id", async (req, res) => {
  try {
    const result = await Contact.updateOne(
      { _id: req.params.id },
      { $set: { unreaded: "read" } }
    );

    res.json({ message: "Contact marked as read", result, success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", success: false });
  }
});


router.post("/register",async(req,res)=>{

   const { name, phone, email, password, confirmPassword } = req.body;

   const haspassword= await password.has(10)

    const register = new Register({
      name,
      phone,
      email,
      password:haspassword,
    });
     await register.save();
      res.status(201).json({ message: "User registered successfully" });
})

//email section 

const emailopts={}
const emailverified={}
const emaillock = {};

router.post("/send-email-otp",async(req,res)=>{
  const {email}=req.body
  if(!email)
  {
    return res.status(400).json({message:"email is required"})
  }
  const otp=Math.floor(100000 + Math.random()*900000).toString()
  
const sent = await sendEmail(
  email,
  "Email Verification - One Time Password (OTP)",
  `Your One-Time Password (OTP) is ${otp}. It is valid for 2 minutes. Do not share this code with anyone.`,
  `
    <div style="font-family: Arial, sans-serif; line-height: 1.6;">
      <h2 style="color: #333;">Email Verification</h2>
      <p>Dear User,</p>
      <p>Your One-Time Password (OTP) for email verification is:</p>
      <h3 style="color: #007bff; letter-spacing: 2px;">${otp}</h3>
      <p>This OTP is valid for <b>2 minutes</b>. Please do not share this code with anyone for security reasons.</p>
      <p>Thank you,<br><b>Team Vishnu</b></p>
    </div>
  `
);


  emailopts[email]={
    otp,expiresAt: Date.now() + 2 * 60 * 1000,
  }

  setTimeout(() => {
  delete emailopts[email];
}, 2 * 60 * 1000);

  res.json({ message: "OTP sent successfully" });

})

router.post("/verify-email-otp",(req,res)=>{

  const {email,otp}=req.body
  const record=emailopts[email]
  if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }
    if(Date.now()> record.expiresAt)
    {
      return res.status(400).json({message:"OTP expired or not found"})
    }
    if(otp !== record.otp )
    {
      return res.status(400).json({message:"invalid otp"})
    }

    delete emailopts[email]
    emailverified[email]=true
    return res.json({ message: "Email verified successfully" });
})

module.exports = router;