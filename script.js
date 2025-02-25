const fs = require("fs");
const path = require("path");

const classesToUpdate = ["pl", "pr", "pb", "gap"];

// Function to transform class names by dividing the value by 4 and flooring it
const transformClassNames = (className) => {
  const regex = new RegExp(`(${classesToUpdate.join("|")})-(\\d+)`, "g");

  return className.replace(regex, (match, prefix, value) => {
    const newValue = Math.floor(parseInt(value, 10) / 4);
    return `${prefix}-${newValue}`;
  });
};

// Function to process a single .tsx file
const processFile = (filePath) => {
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const updatedContent = transformClassNames(fileContent);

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
console.log("🚀 Starting padding & gap class conversion...");
walkDirectory(".");
console.log("✅ Conversion complete!");
