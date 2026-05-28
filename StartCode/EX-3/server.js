const express = require("express");

const logger = require("./logger");
const validateQuery = require("./validateQuery");
const auth = require("./auth");

const app = express();
const PORT = 3000;

// Global middleware
app.use(logger);

// Sample data
const courses = [
  {
    id: "CSE101",
    title: "Introduction to Computer Science",
    department: "CSE",
    level: "undergraduate",
    credits: 3,
    instructor: "Dr. KimAng",
    semester: "fall",
  },
  {
    id: "CSE201",
    title: "Data Structures",
    department: "CSE",
    level: "undergraduate",
    credits: 4,
    instructor: "Dr. Smith",
    semester: "spring",
  },
  {
    id: "CSE501",
    title: "Machine Learning",
    department: "CSE",
    level: "graduate",
    credits: 5,
    instructor: "Dr. Johnson",
    semester: "fall",
  },
];

// Route with middleware
app.get(
  "/departments/:dept/courses",
  auth, // optional
  validateQuery,
  (req, res) => {
    const dept = req.params.dept.toUpperCase();

    const {
      level,
      minCredits,
      maxCredits,
      semester,
      instructor,
    } = req.query;

    let filteredCourses = courses.filter(
      (course) => course.department === dept
    );

    if (level) {
      filteredCourses = filteredCourses.filter(
        (course) => course.level === level.toLowerCase()
      );
    }

    if (minCredits) {
      filteredCourses = filteredCourses.filter(
        (course) => course.credits >= Number(minCredits)
      );
    }

    if (maxCredits) {
      filteredCourses = filteredCourses.filter(
        (course) => course.credits <= Number(maxCredits)
      );
    }

    if (semester) {
      filteredCourses = filteredCourses.filter(
        (course) =>
          course.semester.toLowerCase() ===
          semester.toLowerCase()
      );
    }

    if (instructor) {
      filteredCourses = filteredCourses.filter((course) =>
        course.instructor
          .toLowerCase()
          .includes(instructor.toLowerCase())
      );
    }

    res.json({
      results: filteredCourses,
      meta: {
        total: filteredCourses.length,
      },
    });
  }
);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});