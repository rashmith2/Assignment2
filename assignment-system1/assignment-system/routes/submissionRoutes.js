const express = require("express");
const router = express.Router();

const {
    submitAssignment,
    getSubmissionsByAssignment
} = require("../controllers/submissionController");

// Routes
router.post("/", submitAssignment);
router.get("/:assignmentId", getSubmissionsByAssignment);

module.exports = router;