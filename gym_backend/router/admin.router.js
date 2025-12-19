const express = require("express");
const router = express.Router();
const Trainer = require('../model/admin/trainer.js')
const Benefit =require('../model/admin/benifit.js')
const Class = require("../model/admin/classes.js");
const Testimonial=require("../model/admin/testimonial.js")
const Blog=require("../model/admin/blog.js")
const Member=require("../model/admin/members.js")
const multer=require("multer")
const path=require("path")


// Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext); // add extension
  },
});

const upload = multer({ storage });

// Add a new trainer
router.post("/addtrainer", upload.single("image"), async (req, res) => {
  try {
    const data = req.body;

    const trainer = new Trainer({
      username: data.username || "",
      age: Number(data.age) || 0,
      gender: data.gender || "",
      education: data.education || "",
      description: data.description || "",
      image: req.file ? req.file.path : "",
    });

    const save = await trainer.save();
    res.json({ message: "Trainer added", data: save });

  } catch (err) {
    res.status(500).json({ error: "Error adding trainer" });
  }
});

router.get("/gettrainer", (req, res) => {
  Trainer.find()
    .then((trainers) => {
      res.json(trainers);
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Failed to fetch trainers" });
    });
});

router.delete("/trainerdelete/:id", async (req, res) => {
 
 
    let result = await Trainer.deleteOne({ _id: req.params.id });
    res.send(result);
  
});

// PUT /admin/updatetrainer/:id
router.put("/updatetrainer/:id", async (req, res) => {
  
    const result = await Trainer.updateOne(
      { _id: req.params.id },
      { $set: req.body }
    );

  

    res.json({ message: "Trainer updated successfully", result });
  
});


// Add a new  benifits

router.post("/addbenefit", async (req, res) => {
  try {
    const { benifitname, description, image } = req.body;

    const newBenefit = new Benefit({
      benifitname: benifitname || "",
      description: description || "",
      image: image || "", // optional
    });

    const savedBenefit = await newBenefit.save();
    res.status(201).json({ message: "Benefit added successfully", savedBenefit });
  } catch (err) {
    console.error("Error in /addbenefit:", err);
    res.status(500).json({ error: "Failed to add benefit" });
  }
});

// GET /admin/getbenefit
router.get("/getbenefit", async (req, res) => {
  try {
    const benefits = await Benefit.find();
    res.json(benefits);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch benefits" });
  }
});

// DELETE /admin/benefitdelete/:id
router.delete("/benefitdelete/:id", async (req, res) => {
  try {
    const result = await Benefit.deleteOne({ _id: req.params.id });
    res.json({ message: "Benefit deleted successfully", result });
  } catch (err) {
    console.error("Error deleting benefit:", err);
    res.status(500).json({ error: "Failed to delete benefit" });
  }
});

// PUT /admin/updatebenefit/:id
router.put("/updatebenefit/:id", async (req, res) => {
  try {
    const result = await Benefit.updateOne(
      { _id: req.params.id },
      { $set: req.body }
    );

    res.json({ message: "Benefit updated successfully", result });
  } catch (err) {
    console.error("Error updating benefit:", err);
    res.status(500).json({ error: "Failed to update benefit" });
  }
});


// POST /admin/addclass
router.post("/addclass", async (req, res) => {
  try {
    const { classname, trainer, day, time } = req.body;

    const newClass = new Class({
      classname: classname || "",
      trainer: trainer || "",
      day: day || "",
      time: time || "",
    });

    const savedClass = await newClass.save();
    res.status(201).json({ message: "Class added successfully", savedClass });
  } catch (err) {
    console.error("Error in /addclass:", err);
    res.status(500).json({ error: "Failed to add class" });
  }
});

// GET /admin/getclasses
router.get("/getclasses", async (req, res) => {
  try {
    const classes = await Class.find();
    res.json(classes);
  } catch (err) {
    console.error("Error fetching classes:", err);
    res.status(500).json({ error: "Failed to fetch classes" });
  }
});

// DELETE /admin/deleteclass/:id
router.delete("/deleteclass/:id", async (req, res) => {
  try {
    const result = await Class.deleteOne({ _id: req.params.id });
    res.json({ message: "Class deleted successfully", result });
  } catch (err) {
    console.error("Error deleting class:", err);
    res.status(500).json({ error: "Failed to delete class" });
  }
});

// PUT /admin/updateclass/:id
router.put("/updateclass/:id", async (req, res) => {
  try {
    const result = await Class.updateOne(
      { _id: req.params.id },
      { $set: req.body }
    );
    res.json({ message: "Class updated successfully", result });
  } catch (err) {
    console.error("Error updating class:", err);
    res.status(500).json({ error: "Failed to update class" });
  }
});

// ➕ Add Testimonial
router.post("/addtestimonial", async (req, res) => {
  try {
    const testimonial = new Testimonial(req.body);
    await testimonial.save();
    res.json({ success: true, message: "Testimonial added", data: testimonial });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 📌 Get All Testimonials
router.get("/gettestimonials", async (req, res) => {
  try {
    const testimonials = await Testimonial.find();
    res.json(testimonials);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ✏️ Update Testimonial
router.put("/updatetestimonial/:id", async (req, res) => {
  try {
    const updated = await Testimonial.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ success: true, message: "Testimonial updated", data: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ❌ Delete Testimonial
router.delete("/deletetestimonial/:id", async (req, res) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Testimonial deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ➕ Add Blog
router.post("/addblog", async (req, res) => {
  try {
    const blog = new Blog(req.body);
    await blog.save();
    res.json({ success: true, message: "Blog added", data: blog });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 📌 Get All Blogs
router.get("/getblogs", async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ✏️ Update Blog
router.put("/updateblog/:id", async (req, res) => {
  try {
    const updated = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ success: true, message: "Blog updated", data: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ❌ Delete Blog
router.delete("/deleteblog/:id", async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Blog deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});


// ➕ Add Member
router.post("/addmember", async (req, res) => {
  try {
    const member = new Member(req.body);
    await member.save();
    res.json({ success: true, message: "Member added", data: member });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 📌 Get All Members
// 📌 Get All Members (and auto-delete expired ones)
// 📌 Get All Members (auto-delete expired using DD-MM-YY format)
router.get("/getmembers", async (req, res) => {
  try {
    // Function to format date as DD-MM-YY
    const formatDate = (date) => {
      const d = new Date(date);
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const yy = String(d.getFullYear()).slice(-2); // last 2 digits of year
      return `${dd}-${mm}-${yy}`;
    };

    const today = formatDate(new Date());

    // First fetch all members
    const allMembers = await Member.find();

    // Find expired members
    const expired = allMembers.filter(
      (m) => m.lastDate && formatDate(m.lastDate) === today
    );

    // Delete expired members
    if (expired.length > 0) {
      await Member.deleteMany({
        _id: { $in: expired.map((m) => m._id) },
      });
    }

    // Fetch remaining members
    const members = await Member.find();
    res.json(members);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});



// ✏️ Update Member
router.put("/updatemember/:id", async (req, res) => {
  try {
    const updated = await Member.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, message: "Member updated", data: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ❌ Delete Member
router.delete("/deletemember/:id", async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Member deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});







module.exports = router;
