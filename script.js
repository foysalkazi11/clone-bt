const fs = require("fs");
const path = require("path");

const marginClasses = ["mt", "mr", "mb", "ml"];

// Function to transform class names by dividing the value by 4 and flooring it
const transformMarginClass = (className) => {
  const regex = new RegExp(`(${marginClasses.join("|")})-(\\d+)`, "g");

  return className.replace(regex, (match, prefix, value) => {
    const newValue = Math.floor(parseInt(value, 10) / 4);
    return `${prefix}-${newValue}`;
  });
};

// Function to process a single .tsx file
const processFile = (filePath) => {
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const updatedContent = transformMarginClass(fileContent);

  if (updatedContent !== fileContent) {
    console.log(`✅ Updated: ${filePath}`);
    fs.writeFileSync(filePath, updatedContent);
  } else {
    console.log(`ℹ️ No changes needed: ${filePath}`);
  }
};

// Recursively walk through directories and process .tsx files
const walkDirectory = (dirPath) => {
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const fullPath = path.join(dirPath, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      walkDirectory(fullPath); // Process subdirectories
    } else if (fullPath.endsWith(".tsx")) {
      processFile(fullPath); // Only process .tsx files
    }
  });
};

// Start processing from the project root
console.log("🚀 Starting margin class conversion...");
walkDirectory(".");
console.log("✅ Conversion complete!");
