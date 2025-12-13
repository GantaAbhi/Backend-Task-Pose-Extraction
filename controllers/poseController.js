const { exec } = require("child_process");
const db = require("../sql/db");
const Image = require("../nosql/mongo");

exports.extractPose = async (req, res) => {
    const imagePath = req.file.path;

    exec(`python python/extract_pose.py ${imagePath}`, async (err, stdout) => {
        if (err) return res.status(500).json({ error: err.message });

        const keypoints = JSON.parse(stdout);

        // Save to SQL
        db.query(
            "INSERT INTO keypoints (imageName, keypoints) VALUES (?, ?)",
            [req.file.filename, JSON.stringify(keypoints)],
            (err, result) => {
               if (err) {
                 console.error("❌ MySQL Insert Error:", err);
               } else {
                 console.log("✅ Data inserted into MySQL");
               }
            } 
        );

        // Save image to Mongo
        const img = new Image({
            fileName: req.file.filename,
            image: require("fs").readFileSync(imagePath),
            contentType: req.file.mimetype
        });

        await img.save();

        res.json({
            message: "Pose extracted",
            keypoints
        });
    });
};
