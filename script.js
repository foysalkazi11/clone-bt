const fs = require("fs");
const path = require("path");

// Function to convert rem values from a 10px base to a 16px base (multiply by 0.625)
const convertRem = (remValue) => {
  const numericValue = parseFloat(remValue.replace("rem", ""));
  const newValue = (numericValue * 0.625).toFixed(4); // Round to 4 decimal places
  return `${newValue}rem`;
};

// Function to process each .tsx file
const processFile = (filePath) => {
  const fileContent = fs.readFileSync(filePath, "utf-8");

  // Replace rem values using regex
  const updatedContent = fileContent.replace(
    /([0-9]+(\.[0-9]+)?)rem/g,
    (match, p1) => convertRem(p1),
  );

  // If changes are made, overwrite the file
  if (updatedContent !== fileContent) {
    console.log(`✅ Updated: ${filePath}`);
    fs.writeFileSync(filePath, updatedContent);
  } else {
    console.log(`ℹ️ No changes needed: ${filePath}`);
  }
};

// Recursively walk through directories and process only .tsx files
const walkDirectory = (dirPath) => {
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const fullPath = path.join(dirPath, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      walkDirectory(fullPath); // Recursively process subdirectories
    } else if (fullPath.endsWith(".tsx")) {
      processFile(fullPath); // Only process .tsx files
    }
  });
};

// Start processing from the current directory
console.log("🚀 Starting REM conversion (10px → 16px base) for .tsx files...");
walkDirectory(".");
console.log("✅ Conversion complete!");
