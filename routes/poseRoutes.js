const express = require("express");
const router = express.Router();
const pose = require("../controllers/poseController");

const multer = require("multer");
const upload = multer({ dest: "uploads/" });

router.post("/extract-pose", upload.single("image"), pose.extractPose);

module.exports = router;
const db = require("../sql/db");

/* READ all keypoints */
router.get("/keypoints", (req, res) => {
    db.query("SELECT * FROM keypoints", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

/* DELETE keypoint by ID */
router.delete("/keypoints/:id", (req, res) => {
    db.query(
        "DELETE FROM keypoints WHERE id = ?",
        [req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Record deleted successfully" });
        }
    );
});
