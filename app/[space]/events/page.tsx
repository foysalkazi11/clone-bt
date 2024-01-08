"use client";
import RoomThreadPG from "@atomic/organism/Threads/Room/RoomThread.component";
import Wrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment } from "react";

const EventsPage = () => {
  return (
    <Wrapper>
      {/* <RoomThreadPG /> */}
      <div>
        <h1>Events</h1>
        <h2>Wahid</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum, delectus neque in numquam corrupti cumque
          saepe quibusdam, temporibus repellat aperiam maiores aliquam totam sequi hic officiis ut facere blanditiis sed
        </p>
      </div>
    </Wrapper>
  );
};

const EventLayout = ({ children }: { children: React.ReactNode }) => {
  // console.log("Hello");
  console.log(React.Children.map(children, (child) => child));
  return (
    <div>
      <div style={{ height: 100, background: "red" }}>{children[1]}</div>
      <div style={{ height: 100, background: "green" }}>{children[0]}</div>
    </div>
  );
};

export default EventsPage;
