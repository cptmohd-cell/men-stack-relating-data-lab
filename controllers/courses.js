const express = require("express");
const router = express.Router();
const Course = require("../models/course");
const Instructor = require("../models/instructor");

// POST /courses - Create a course
router.post("/", async (req, res) => {
  try {
    // Validate instructor exists
    if (req.body.instructor) {
      const instructorExists = await Instructor.findById(req.body.instructor);
      if (!instructorExists) {
        return res.redirect("/courses/new");
      }
    }
    await Course.create(req.body);
    res.redirect("/courses");
  } catch (error) {
    console.log(error);
    res.redirect("/courses/new");
  }
});

// GET /courses - Get all courses (populate instructor)
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find().populate("instructor");
    res.render("courses/index.ejs", { courses });
  } catch (error) {
    console.log(error);
    res.redirect("/");
  }
});

// GET /courses/new - Show create course form
router.get("/new", async (req, res) => {
  try {
    const instructors = await Instructor.find();
    res.render("courses/new.ejs", { instructors });
  } catch (error) {
    console.log(error);
    res.redirect("/courses");
  }
});

// GET /courses/:id - Get course by ID
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate("instructor");
    res.render("courses/show.ejs", { course });
  } catch (error) {
    console.log(error);
    res.redirect("/courses");
  }
});

// GET /courses/:id/edit - Show edit course form
router.get("/:id/edit", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    const instructors = await Instructor.find();
    res.render("courses/edit.ejs", { course, instructors });
  } catch (error) {
    console.log(error);
    res.redirect("/courses");
  }
});

// POST /courses/update/:id - Update course
router.post("/update/:id", async (req, res) => {
  try {
    // Validate instructor exists
    if (req.body.instructor) {
      const instructorExists = await Instructor.findById(req.body.instructor);
      if (!instructorExists) {
        return res.redirect(`/courses/${req.params.id}/edit`);
      }
    }
    await Course.findByIdAndUpdate(req.params.id, req.body);
    res.redirect(`/courses/${req.params.id}`);
  } catch (error) {
    console.log(error);
    res.redirect("/courses");
  }
});

// POST /courses/delete/:id - Delete course
router.post("/delete/:id", async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.redirect("/courses");
  } catch (error) {
    console.log(error);
    res.redirect("/courses");
  }
});

// POST /courses/:id/reviews - Add review to course
router.post("/:id/reviews", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    course.reviews.push(req.body);
    await course.save();
    res.redirect(`/courses/${req.params.id}`);
  } catch (error) {
    console.log(error);
    res.redirect(`/courses/${req.params.id}`);
  }
});

// GET /courses/:id/reviews - Show all reviews for a course
router.get("/:id/reviews", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    res.render("courses/reviews.ejs", { course });
  } catch (error) {
    console.log(error);
    res.redirect(`/courses/${req.params.id}`);
  }
});

module.exports = router;
