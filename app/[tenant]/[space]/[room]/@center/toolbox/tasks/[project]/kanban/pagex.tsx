// "use client";
// import Icon from "@atomic/atoms/Icon/Icon.component";
// import IconButton from "@atomic/atoms/IconButton/IconButton.component";
// import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
// import {
//   faEllipsisV,
//   faInfo,
//   faLightbulbGear,
//   faPlus,
//   faSearch,
//   faSliders,
//   faTasks,
// } from "@fortawesome/pro-regular-svg-icons";
// import React, { Fragment, useMemo, useState } from "react";
// import {
//   DndContext,
//   DragEndEvent,
//   DragOverEvent,
//   DragOverlay,
//   DragStartEvent,
//   PointerSensor,
//   useSensor,
//   useSensors,
// } from "@dnd-kit/core";
// import {
//   arrayMove,
//   SortableContext,
//   sortableKeyboardCoordinates,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable";
// import Column from "./partials/Column";
// import TaskMenu from "@atomic/pages/toolbox/tasks/partials/Menu";
// import Menu from "@atomic/ui/button/Menu/Menu.component";
// import { useMutation, useQuery } from "@apollo/client";
// import {
//   EDIT_PROJECT_STATE,
//   EDIT_TASKS,
//   GET_ALL_PROJECT_STATE,
//   GET_TASKS_FOR_ACTIVE_SPRINT,
// } from "@graphql/tasks.graphql";
// import useTicketDetail from "@atomic/pages/toolbox/tasks/hooks/useTicketDetail";
// import { TProjectStatus, TTicket } from "./types";
// import { createPortal } from "react-dom";
// import Ticket from "./partials/Ticket";
// import { Toast } from "node_modules/react-toastify/dist/components";
// import { toastError } from "library/toast";

// const TasksCenter = ({ params }: { params: Params & { project: string } }) => {
//   const [columns, setColumns] = useState<TProjectStatus[]>([]);
//   const [tickets, setTickets] = useState<TTicket[]>([]);
//   const [draggingColumn, setDraggingColumn] = useState<TProjectStatus | null>(
//     null,
//   );
//   const [draggingTicket, setDraggingTicket] = useState<TTicket | null>(null);

//   useQuery(GET_ALL_PROJECT_STATE, {
//     variables: {
//       projectId: params.project,
//     },
//     onCompleted(data) {
//       if (!data) return;
//       setColumns(data.getAllProjectState || []);
//     },
//   });
//   useQuery(GET_TASKS_FOR_ACTIVE_SPRINT, {
//     variables: {
//       projectId: params.project,
//     },
//     onCompleted(data) {
//       if (!data) return;
//       setTickets([...data.getAllTasksForAnActiveSprint]);
//     },
//     onError() {
//       toastError(
//         "You do not have any active sprint. Do it from the backlog page",
//       );
//     },
//   });
//   const [editProjectState] = useMutation(EDIT_PROJECT_STATE);
//   const [editTicket] = useMutation(EDIT_TASKS);

//   const sensors = useSensors(
//     useSensor(PointerSensor, {
//       activationConstraint: {
//         distance: 8,
//       },
//     }),
//   );
//   const columnIds = useMemo(
//     () => columns.map((column) => column._id),
//     [columns],
//   );

//   const onDragStart = (event: DragStartEvent) => {
//     if (!event.active.data.current) return;
//     const { type, column, ticket } = event.active.data.current;
//     if (type === "Column") return setDraggingColumn(column);
//     if (type === "Ticket") return setDraggingTicket(ticket);
//   };

//   const onDragOver = (event: DragOverEvent) => {
//     const { active, over } = event;

//     // If the dragEnd was not under a valid droppable element we skip
//     if (!over) return;

//     const activeId = active.id;
//     const overId = over.id;

//     // If we drag and drop at the same thing
//     if (activeId === overId) return;

//     const isActiveATicket = active.data.current?.type === "Ticket";
//     const isOverATask = over.data.current?.type === "Ticket";

//     if (!isActiveATicket) return;

//     // If one task was dragged and dropped into another task. It could be within the same column or on the different column
//     if (isActiveATicket && isOverATask) {
//       // Find the indices
//       const activeIdx = tickets.findIndex((ticket) => ticket._id === activeId);
//       const overIdx = tickets.findIndex((ticket) => ticket._id === overId);

//       // Return early if either index is invalid
//       if (activeIdx === -1 || overIdx === -1) return tickets;

//       // Create a deep copy with the updated projectStateId
//       const ticketsWithUpdatedState = tickets.map((ticket, index) =>
//         index === activeIdx
//           ? { ...ticket, projectStateId: tickets[overIdx].projectStateId }
//           : ticket,
//       );

//       // Handle the reordering without arrayMove
//       const reorderedTickets = [...ticketsWithUpdatedState];
//       const [movedItem] = reorderedTickets.splice(activeIdx, 1);
//       reorderedTickets.splice(overIdx, 0, movedItem);

//       // Update state with the new immutable array
//       setTickets(reorderedTickets);
//       editTicket({
//         variables: {
//           input: {
//             editId: tickets[activeIdx]._id,
//             createEditTask: {
//               projectStateId: tickets[overIdx].projectStateId,
//               order: overIdx + 1,
//             },
//           },
//         },
//       });
//     }

//     const isOverAColumn = over.data.current?.type === "Column";
//     if (isActiveATicket && isOverAColumn) {
//       setTickets(
//         tickets
//           .map((ticket) => {
//             if (ticket._id === activeId) {
//               return { ...ticket, projectStateId: overId as string };
//             }
//             return { ...ticket };
//           })
//           .sort((a, b) => {
//             if (a._id === activeId) return 1; // Move the active ticket to the new position
//             if (b._id === activeId) return -1;
//             return 0;
//           }),
//       );
//       editTicket({
//         variables: {
//           input: {
//             editId: activeId as string,
//             createEditTask: {
//               projectStateId: overId as string,
//               // Assuming last position in the new column
//               order:
//                 tickets.filter((t) => t.projectStateId === overId).length + 1,
//             },
//           },
//         },
//       });
//     }
//   };

//   const onDragEnd = (event: DragEndEvent) => {
//     setDraggingColumn(null);
//     setDraggingTicket(null);

//     const { active, over } = event;

//     // If the dragEnd was not under a valid droppable element we skip
//     if (!over) return;

//     const activeColumnId = active.id;
//     const overColumnId = over.id;

//     // If we drag and drop at the same column position
//     if (activeColumnId === overColumnId) return;

//     const activeColumnIdx = columns.findIndex(
//       (col) => col._id === activeColumnId,
//     );
//     const overColumnIdx = columns.findIndex((col) => col._id === overColumnId);

//     const newColumns = arrayMove(columns, activeColumnIdx, overColumnIdx);
//     setColumns(newColumns);
//     editProjectState({
//       variables: {
//         input: {
//           editId: activeColumnId as string,
//           editProjectState: {
//             order: overColumnIdx + 1,
//           },
//         },
//       },
//     });
//   };
//   return (
//     <Fragment>
//       <Actionbar
//         title="Project"
//         titlePrefix={
//           <Icon icon={faLightbulbGear} color="primary" className="mr-2" />
//         }
//         titleSuffix={
//           <div className="flex items-center ml-4">
//             <button className="text-sm bg-gray-100 px-2 py-1 rounded-xl ml-1">
//               Bigtopa Dev
//             </button>
//             <button className="text-sm bg-gray-100 px-2 py-1 rounded-xl ml-1">
//               Final Alpha Launch 5
//             </button>
//           </div>
//         }
//       >
//         <IconButton
//           variant="outline"
//           icon={faSliders}
//           className="mr-2"
//           onClick={() => {
//             console.log("Close");
//           }}
//         />
//         <IconButton
//           variant="outline"
//           icon={faSearch}
//           className="mr-2"
//           onClick={() => {
//             console.log("Close");
//           }}
//         />
//         <Menu items={[]}>
//           <IconButton
//             variant="outline"
//             icon={faEllipsisV}
//             className="mr-2"
//             onClick={() => {
//               console.log("Close");
//             }}
//           />
//         </Menu>
//       </Actionbar>
//       <TaskMenu project={params.project} />
//       <DndContext
//         sensors={sensors}
//         onDragStart={onDragStart}
//         onDragOver={onDragOver}
//         onDragEnd={onDragEnd}
//       >
//         <ul className="flex gap-4 p-4 pt-6 overflow-auto">
//           <SortableContext items={columnIds}>
//             {columns.map((status) => (
//               <Column
//                 key={status.stateName}
//                 status={status}
//                 tickets={
//                   tickets.filter(
//                     (ticket) => ticket.projectStateId === status._id,
//                   ) || []
//                 }
//               />
//             ))}
//           </SortableContext>
//           <li>
//             <button className="h-8 w-8 bg-gray-50">
//               <Icon icon={faPlus} />
//             </button>
//           </li>
//         </ul>
//         {createPortal(
//           <DragOverlay>
//             {draggingColumn && (
//               <div className="bg-white border border-gray-300 p-2 opacity-80">
//                 <h4 className="text-black text-lg">
//                   {draggingColumn.stateName}
//                 </h4>
//               </div>
//             )}
//             {draggingTicket && <Ticket {...draggingTicket} />}
//           </DragOverlay>,
//           document.body,
//         )}
//       </DndContext>
//     </Fragment>
//   );
// };

// export default TasksCenter;
