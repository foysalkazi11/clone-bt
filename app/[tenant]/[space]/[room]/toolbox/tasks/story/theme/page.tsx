"use client";
import { useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Tabs from "@atomic/atoms/Tabs/Tabs.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { ISSUE_TYPES } from "@atomic/pages/toolbox/tasks/data/Backlog";
import {
  faEllipsisV,
  faShareNodes,
  faTimes,
  faUpRightAndDownLeftFromCenter,
} from "@fortawesome/pro-regular-svg-icons";
import { faInfoCircle } from "@fortawesome/pro-solid-svg-icons";
import { GET_TASK } from "@graphql/tasks.graphql";
import { IssueEnum } from "@type/graphql";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useTicketDetail from "@atomic/pages/toolbox/tasks/hooks/useTicketDetail";
import { defaultTicket, ticketSchema } from "./schema";
import { STORY_TYPE } from "@atomic/pages/toolbox/tasks/data/Story";
import { StoryTypeEnum } from "@atomic/pages/toolbox/tasks/types";
import Properties from "./partials/Properties";

const themeMeta = STORY_TYPE[StoryTypeEnum.THEME];
const KanbanDetail = () => {
  const methods = useForm({
    resolver: zodResolver(ticketSchema),
    defaultValues: defaultTicket,
  });

  // const { data } = useQuery(GET_TASK, {
  //   variables: {
  //     taskId: ticket!,
  //   },
  //   skip: !ticket,
  // });

  // const details = data?.getATask;
  // if (!details) return <p>Loading</p>;

  const type = ISSUE_TYPES[IssueEnum.Task];
  return (
    <FormProvider {...methods}>
      <Actionbar
        title="About Theme"
        titlePrefix={
          <Icon icon={faInfoCircle} color="primary" className="mr-2" />
        }
      >
        <IconButton icon={faTimes} variant="outline" size={24} />
      </Actionbar>
      <section className="p-6">
        <header className="flex justify-between items-center">
          <h4 className="text-xl flex items-center text-fg-dark">
            <Icon
              icon={themeMeta.icon}
              color={themeMeta.color}
              size={24}
              className="mr-1"
            />
            {/* {details.taskId} */}
            THM - 1549
          </h4>
          <div>
            <IconButton
              icon={faUpRightAndDownLeftFromCenter}
              className="mr-1"
            />
            <IconButton icon={faShareNodes} className="mr-1" />
            <IconButton icon={faEllipsisV} />
          </div>
        </header>
        <fieldset className="mt-4">
          <input
            placeholder="Enter a title"
            className="w-full text-[21px] font-medium hover:bg-gray-100 py-1 text-black focus:outline-none placeholder-fg-dark"
          />
        </fieldset>
        <fieldset className="mt-4">
          <label className="text-lg text-black font-bold">Vision</label>
          <textarea
            placeholder="Enter your vision"
            className="text-base w-full h-16 hover:bg-gray-100 mt-2 focus:outline-none py-1"
          />
        </fieldset>
        <fieldset className="mt-1">
          <label className="text-lg text-black font-bold">Mission</label>
          <textarea
            placeholder="Enter your mission"
            className="text-base w-full h-16 hover:bg-gray-100 mt-2 focus:outline-none py-1"
          />
        </fieldset>
        <fieldset className="mt-1 mb-4">
          <label className="text-lg text-black font-bold">Goal</label>
          <textarea
            placeholder="Enter your goal"
            className="text-base w-full h-16 hover:bg-gray-100 mt-2 focus:outline-none py-1"
          />
        </fieldset>
        <Tabs
          tabs={[
            {
              label: "Properties",
              content: <Properties />,
            },
            {
              label: "Comments",
              content: <p>Comments</p>,
            },
            {
              label: "Content",
              content: <p>Comments</p>,
            },
            {
              label: "Related",
              content: <p>Comments</p>,
            },
            {
              label: "Time",
              content: <p>Comments</p>,
            },
          ]}
        />
        <p className="text-base text-fg-light text-center">
          Created February 24, 2025 at 7:38 AM <br />
          Updated March 10, 2025 at 1:51 PM
        </p>
      </section>
    </FormProvider>
  );
};

export default KanbanDetail;
