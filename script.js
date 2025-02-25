const fs = require("fs");
const path = require("path");

// Function to convert rem values from a 10px base to a 16px base (multiply by 0.625)
const convertRem = (remValue) => {
  const numericValue = parseFloat(remValue.replace("rem", ""));
  const newValue = numericValue * 0.625;
  return `${newValue}rem`;
};

// Function to process each file
const processFile = (filePath) => {
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const updatedContent = fileContent.replace(
    /([0-9]+(\.[0-9]+)?)rem/g,
    (match, p1) => convertRem(p1),
  );

  // If there are changes, write the new content to the file
  if (updatedContent !== fileContent) {
    console.log(`Updated: ${filePath}`);
    fs.writeFileSync(filePath, updatedContent);
  } else {
    console.log(`No changes needed in: ${filePath}`);
  }
};

// Walk through all .scss files and process them
const walkDirectory = (dirPath) => {
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const fullPath = path.join(dirPath, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      walkDirectory(fullPath); // Recursively walk through subdirectories
    } else if (
      fullPath.endsWith(".scss") ||
      fullPath.endsWith(".module.scss")
    ) {
      processFile(fullPath); // Process .scss and .module.scss files
    }
  });
};

// Start processing from the current directory
walkDirectory(".");
