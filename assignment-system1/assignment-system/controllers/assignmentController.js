const Assignment = require("../models/Assignment");
const Submission = require("../models/Submission");
// ✅ Create Assignment
exports.createAssignment = async (req, res) => {
    try {
        const { title, subject, dueDate } = req.body;

        // ✅ Validation
        if (!title || !subject || !dueDate) {
            return res.status(400).json({
                message: "Title, subject, and due date are required"
            });
        }

        const assignment = new Assignment(req.body);
        await assignment.save();

        res.status(201).json(assignment);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ✅ Get All Assignments
exports.getAllAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find().sort({ dueDate: 1 });

        const updatedAssignments = await Promise.all(
            assignments.map(async (a) => {

                // ✅ Status update
                if (new Date() > new Date(a.dueDate)) {
                    a.status = "closed";
                } else {
                    a.status = "active";
                }

                // ✅ Submission count
                const submissions = await Submission.find({
                    assignmentId: a._id
                });

                return {
                    ...a.toObject(),
                    submissionCount: submissions.length
                };
            })
        );

        res.json(updatedAssignments);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ✅ Get Single Assignment
exports.getAssignmentById = async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).json({ message: "Assignment not found" });
        }

        // ✅ Status check
        if (new Date() > new Date(assignment.dueDate)) {
            assignment.status = "closed";
        } else {
            assignment.status = "active";
        }

        res.json(assignment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ✅ Update Assignment
exports.updateAssignment = async (req, res) => {
    try {
        const updated = await Assignment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ✅ Delete Assignment
exports.deleteAssignment = async (req, res) => {
    try {
        await Assignment.findByIdAndDelete(req.params.id);
        res.json({ message: "Assignment deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};