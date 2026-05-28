// server.js
import express from 'express';
import courses from "./course.js";
const app = express();
const PORT = 3000;

// Route: GET /departments/:dept/courses
app.get('/departments/:dept/courses', (req, res) => {
    const { dept } = req.params;
    const { level, minCredits, maxCredits, semester, instructor } = req.query;
    if (minCredits && maxCredits && Number(minCredits) > Number(maxCredits)) {
        return res.status(400).json({ error: 'minCredits cannot be greater than maxCredits' });
    }
    let filteredCourses = courses.filter(course => course.department.toLowerCase() === dept.toLowerCase());

    if (level) {
        filteredCourses = filteredCourses.filter(course => course.level.toLowerCase() === level.toLowerCase());
    }
    if (minCredits) {
        filteredCourses = filteredCourses.filter(course => course.credits >= Number(minCredits));
    }
    if (maxCredits) {
        filteredCourses = filteredCourses.filter(course => course.credits <= Number(maxCredits));
    }
    if (semester) {
        filteredCourses = filteredCourses.filter(course => course.semester.toLowerCase() === semester.toLowerCase());
    }
    if (instructor) {
        filteredCourses = filteredCourses.filter(course => course.instructor.toLowerCase() === instructor.toLowerCase());
    }
    if (filteredCourses.length === 0) {
        return res.status(404).json({ error: 'No courses found matching the criteria' });
    }
    res.json({results: filteredCourses, meta: { total: filteredCourses.length } });
   
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});