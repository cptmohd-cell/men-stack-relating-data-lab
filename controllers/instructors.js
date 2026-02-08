const express = require("express");
const router = express.Router();
const Instructor = require("../models/instructor");

// GET /instructors/new - Show create instructor form
router.get("/new", (req, res) => {
  res.render("instructors/new.ejs");
});

// POST /instructors - Create instructor
router.post("/", async (req, res) => {
  try {
    await Instructor.create(req.body);
    res.redirect("/instructors");
  } catch (error) {
    console.log(error);
    res.redirect("/instructors/new");
  }
});

// GET /instructors - Get all instructors
router.get("/", async (req, res) => {
  try {
    const instructors = await Instructor.find();
    res.render("instructors/index.ejs", { instructors });
  } catch (error) {
    console.log(error);
    res.redirect("/");
  }
});

// GET /instructors/:id - Get instructor by ID
router.get("/:id", async (req, res) => {
  try {
    const instructor = await Instructor.findById(req.params.id);
    res.render("instructors/show.ejs", { instructor });
  } catch (error) {
    console.log(error);
    res.redirect("/instructors");
  }
});

module.exports = router;
