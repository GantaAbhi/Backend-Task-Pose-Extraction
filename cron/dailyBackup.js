const cron = require("node-cron");
const archiver = require("archiver");
const fs = require("fs");
const nodemailer = require("nodemailer");

cron.schedule("59 23 * * *", () => {
    const date = new Date().toISOString().split("T")[0];
    const outputPath = `backups/${date}-backup.zip`;

    const output = fs.createWriteStream(outputPath);
    const archive = archiver("zip");

    archive.pipe(output);

    archive.directory("sql/", false);
    archive.directory("nosql/", false);

    archive.finalize();

    output.on("close", () => {
        sendEmail(outputPath, date);
    });
});

function sendEmail(zipFile, date) {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "your@gmail.com",
            pass: "password"
        }
    });

    transporter.sendMail({
        from: "your@gmail.com",
        to: "receiver@gmail.com",
        subject: `Daily DB Backup - ${date}`,
        text: "Attached is the backup.",
        attachments: [{ path: zipFile }]
    });
}

module.exports = {};
