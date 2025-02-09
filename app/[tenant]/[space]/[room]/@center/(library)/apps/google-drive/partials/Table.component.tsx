// import React from "react";
// import { useTable, useSortBy, Column } from "@tanstack/react-table";
// import { ChevronDown, ChevronUp, MoreVertical } from "lucide-react";
// import "./FileListTable.scss";

// interface FileData {
//   name: string;
//   type: string;
//   date: string;
//   size: string;
// }

// const data: FileData[] = [
//   { name: "Color scheme", type: "Docs", date: "Sep 6, 2024", size: "3.9 MB" },
//   { name: "Blending Space", type: "Docs", date: "Sep 1, 2024", size: "182 KB" },
//   {
//     name: "Pitch Presentation",
//     type: "Slides",
//     date: "Aug 29, 2024",
//     size: "83 KB",
//   },
//   {
//     name: "Polly playbook version 2",
//     type: "Docs",
//     date: "Aug 27, 2024",
//     size: "97 KB",
//   },
//   {
//     name: "Meta descriptions",
//     type: "Sheets",
//     date: "Aug 8, 2024",
//     size: "104 KB",
//   },
//   {
//     name: "Prompt directory",
//     type: "Docs",
//     date: "Aug 7, 2024",
//     size: "104 KB",
//   },
//   { name: "Lead List", type: "Sheets", date: "Aug 2, 2024", size: "98 KB" },
//   {
//     name: "Lead capture form",
//     type: "Forms",
//     date: "Aug 1, 2024",
//     size: "3.1 MB",
//   },
//   {
//     name: "Pitch for investors",
//     type: "Slides",
//     date: "Jul 25, 2024",
//     size: "2.1 MB",
//   },
//   {
//     name: "Marketing talking points",
//     type: "Docs",
//     date: "Jul 18, 2024",
//     size: "2.5 MB",
//   },
// ];

// const columns: Column<FileData>[] = [
//   { Header: "Name", accessor: "name" },
//   { Header: "Type", accessor: "type" },
//   { Header: "Date", accessor: "date" },
//   { Header: "Size", accessor: "size" },
// ];

// const FileListTable: React.FC = () => {
//   const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
//     useTable({ columns, data }, useSortBy);

//   return (
//     <div className="file-list-table">
//       <table {...getTableProps()}>
//         <thead>
//           {headerGroups.map((headerGroup) => (
//             <tr key={headerGroup.id} {...headerGroup.getHeaderGroupProps()}>
//               {headerGroup.headers.map((column) => (
//                 <th {...column.getHeaderProps(column.getSortByToggleProps())}>
//                   {column.render("Header")}
//                   <span>
//                     {column.isSorted ? (
//                       column.isSortedDesc ? (
//                         <ChevronDown className="sort-icon" />
//                       ) : (
//                         <ChevronUp className="sort-icon" />
//                       )
//                     ) : (
//                       ""
//                     )}
//                   </span>
//                 </th>
//               ))}
//               <th></th>
//             </tr>
//           ))}
//         </thead>
//         <tbody {...getTableBodyProps()}>
//           {rows.map((row) => {
//             prepareRow(row);
//             return (
//               <tr {...row.getRowProps()}>
//                 {row.cells.map((cell) => (
//                   <td {...cell.getCellProps()}>{cell.render("Cell")}</td>
//                 ))}
//                 <td>
//                   <button className="more-button">
//                     <MoreVertical size={16} />
//                   </button>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default FileListTable;
