// import { Node } from "@tiptap/core";
// import { ReactNodeViewRenderer } from "@tiptap/react";
// import React, { useState, useRef, useEffect } from "react";

// // Custom Image Node Extension
// export const ResizableImage = Node.create({
//   name: "resizableImage",

//   group: "block",

//   atom: true,

//   addAttributes() {
//     return {
//       src: {
//         default: null,
//       },
//       alt: {
//         default: null,
//       },
//       width: {
//         default: "100%",
//       },
//       height: {
//         default: "auto",
//       },
//       cropX: {
//         default: 0,
//       },
//       cropY: {
//         default: 0,
//       },
//       cropWidth: {
//         default: "100%",
//       },
//       cropHeight: {
//         default: "100%",
//       },
//     };
//   },

//   parseHTML() {
//     return [
//       {
//         tag: "img[src]",
//         getAttrs: (el) => ({
//           src: el.getAttribute("src"),
//           alt: el.getAttribute("alt"),
//           width: el.getAttribute("width"),
//           height: el.getAttribute("height"),
//         }),
//       },
//     ];
//   },

//   renderHTML({ HTMLAttributes }) {
//     return ["img", HTMLAttributes];
//   },

//   addNodeView() {
//     return ReactNodeViewRenderer(ImageComponent);
//   },
// });

// // Image Component with Resize and Crop
// const ImageComponent = ({ node, updateAttributes }) => {
//   const [isResizing, setIsResizing] = useState(false);
//   const [isCropping, setIsCropping] = useState(false);
//   const imageRef = useRef(null);
//   const containerRef = useRef(null);

//   // Resize functionality
//   const startResize = (e) => {
//     e.preventDefault();
//     setIsResizing(true);

//     const startWidth = imageRef.current.clientWidth;
//     const startX = e.clientX;

//     const handleMouseMove = (e) => {
//       const newWidth = startWidth + (e.clientX - startX);
//       updateAttributes({
//         width: `${newWidth}px`,
//       });
//     };

//     const handleMouseUp = () => {
//       setIsResizing(false);
//       document.removeEventListener("mousemove", handleMouseMove);
//       document.removeEventListener("mouseup", handleMouseUp);
//     };

//     document.addEventListener("mousemove", handleMouseMove);
//     document.addEventListener("mouseup", handleMouseUp);
//   };

//   // Crop functionality
//   // const startCrop = (e) => {
//   //   e.preventDefault();
//   //   setIsCropping(true);

//   //   const imageRect = imageRef.current.getBoundingClientRect();
//   //   const startX = e.clientX - imageRect.left;
//   //   const startY = e.clientY - imageRect.top;

//   //   const handleMouseMove = (e) => {
//   //     const currentX = e.clientX - imageRect.left;
//   //     const currentY = e.clientY - imageRect.top;

//   //     const cropX = Math.min(startX, currentX);
//   //     const cropY = Math.min(startY, currentY);
//   //     const cropWidth = Math.abs(currentX - startX);
//   //     const cropHeight = Math.abs(currentY - startY);

//   //     updateAttributes({
//   //       cropX,
//   //       cropY,
//   //       cropWidth,
//   //       cropHeight,
//   //     });
//   //   };

//   //   const handleMouseUp = () => {
//   //     setIsCropping(false);
//   //     document.removeEventListener("mousemove", handleMouseMove);
//   //     document.removeEventListener("mouseup", handleMouseUp);
//   //   };

//   //   document.addEventListener("mousemove", handleMouseMove);
//   //   document.addEventListener("mouseup", handleMouseUp);
//   // };

//   return (
//     <div ref={containerRef} className="relative inline-block">
//       <img
//         ref={imageRef}
//         src={node.attrs.src}
//         alt={node.attrs.alt}
//         style={{
//           width: node.attrs.width,
//           height: node.attrs.height,
//           clipPath: isCropping
//             ? `inset(${node.attrs.cropY}px ${node.attrs.cropX}px ${node.attrs.cropHeight}px ${node.attrs.cropWidth}px)`
//             : "none",
//         }}
//         className="max-w-full"
//       />

//       {/* Resize handle */}
//       <div
//         className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize bg-blue-500"
//         onMouseDown={startResize}
//       />

//       {/* Crop button */}
//       <button
//         className="absolute top-2 right-2 px-2 py-1 bg-blue-500 text-white rounded"
//         onClick={() => setIsCropping(!isCropping)}
//       >
//         {isCropping ? "Finish Crop" : "Crop"}
//       </button>

//       {/* Crop overlay */}
//       {isCropping && (
//         <div
//           className="absolute inset-0 bg-black bg-opacity-50"
//           onMouseDown={startCrop}
//         />
//       )}
//     </div>
//   );
// };
