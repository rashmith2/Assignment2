const Submission = require("../models/Submission");
const Assignment = require("../models/Assignment");

// ✅ Submit Assignment
exports.submitAssignment = async (req, res) => {
    try {
        const { assignmentId, studentName, content } = req.body;

        // ✅ Validation
        if (!assignmentId || !studentName || !content) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const assignment = await Assignment.findById(assignmentId);

        if (!assignment) {
            return res.status(404).json({ message: "Assignment not found" });
        }

        if (new Date() > new Date(assignment.dueDate)) {
            return res.status(400).json({ message: "Submission deadline passed" });
        }

        const existing = await Submission.findOne({
            assignmentId,
            studentName
        });

        if (existing) {
            return res.status(400).json({
                message: "You have already submitted this assignment"
            });
        }

        const submission = new Submission({
            assignmentId,
            studentName,
            content
        });

        await submission.save();

        res.status(201).json(submission);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ✅ Get submissions for an assignment
exports.getSubmissionsByAssignment = async (req, res) => {
    try {
        const submissions = await Submission.find({
            assignmentId: req.params.assignmentId
        });

        res.json(submissions);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};