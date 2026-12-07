const { execSync } = require("child_process");


try {
  execSync(`osascript -e 'tell application "Adobe Photoshop 2026" to do javascript file "${__dirname}/adobe-psd-export-images.jsx"'`, { stdio: "inherit" });

  execSync(`node node-create-svg-with-mask.js`, { stdio: "inherit" });

  execSync(`node node-svg-base64-image.js`, { stdio: "inherit" });

  console.log("Pipeline complete.");
} catch (error) {
  console.error("Pipeline failed:", error.message);
}