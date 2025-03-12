// import React, { useEffect, useState } from "react";
// import { MeetupService } from "../services/MeetupService";
// import { useApolloClient } from "@apollo/client";
// import { AVMeetup } from "@av-meetup-core/types";
// import dayjs from "dayjs"; // For date handling

// interface RecurringMeetupProps {
//   passcode: string; // Passcode to fetch meetup details
// }

// const RecurringMeetup: React.FC<RecurringMeetupProps> = ({ passcode }) => {
//   const client = useApolloClient();
//   const meetupService = new MeetupService(client);
//   const [meetup, setMeetup] = useState<AVMeetup | null>(null);
//   const [nextDate, setNextDate] = useState<string | null>(null);

//   // Function to get the next meetup occurrence
//   const findNextOccurrence = (occurrences: { date: string }[]) => {
//     const today = dayjs();
//     const upcoming = occurrences
//       .map((occ) => dayjs(occ.date))
//       .find((occDate) => occDate.isAfter(today));

//     return upcoming ? upcoming.format("YYYY-MM-DD") : null;
//   };

//   useEffect(() => {
//     const fetchMeetup = async () => {
//       const data = await meetupService.getMeetupByPasscode(passcode);
//       if (data && data.occurrences) {
//         setMeetup(data);
//         const next = findNextOccurrence(data.occurrences);
//         setNextDate(next);
//       }
//     };

//     fetchMeetup(); // Initial fetch

//     // Auto-update every day at midnight
//     const interval = setInterval(() => {
//       fetchMeetup();
//     }, 24 * 60 * 60 * 1000); // Refresh every 24 hours

//     return () => clearInterval(interval); // Cleanup on unmount
//   }, [passcode]);

//   return (
//     <div className="p-4 border rounded shadow-lg bg-white">
//       <h2 className="text-xl font-bold text-gray-800">
//         {meetup?.title || "Meetup"}
//       </h2>
//       <p className="text-gray-600">
//         {meetup?.description || "No description available."}
//       </p>
//       <p className="mt-2 text-blue-600 font-semibold">
//         Next Meetup: {nextDate || "No upcoming meetup"}
//       </p>
//     </div>
//   );
// };

// export default RecurringMeetup;
