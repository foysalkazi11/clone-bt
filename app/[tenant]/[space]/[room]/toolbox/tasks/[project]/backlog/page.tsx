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
import { usePanel } from "context/Panel.context";
import { useSearchParams } from "next/navigation";
import React, { Fragment, useEffect } from "react";
import Settings from "./partials/Settings";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { defaultTicket, ticketSchema } from "./schema";

const KanbanDetail = () => {
  const searchParams = useSearchParams();
  const ticket = searchParams.get("ticket");

  const { openPanel, closePanel } = usePanel();
  const methods = useForm({
    resolver: zodResolver(ticketSchema),
    defaultValues: defaultTicket,
  });

  const { data } = useQuery(GET_TASK, {
    variables: {
      taskId: ticket!,
    },
    skip: !ticket,
  });

  useEffect(() => {
    if (ticket) {
      openPanel("right");
    } else {
      closePanel("right");
    }
  }, [closePanel, openPanel, ticket]);

  const details = data?.getATask;
  if (!details) return <p>Loading</p>;

  const type = ISSUE_TYPES[IssueEnum.Task];
  return (
    <FormProvider {...methods}>
      <Actionbar
        title="About"
        titlePrefix={
          <Icon icon={faInfoCircle} color="primary" className="mr-1" />
        }
      >
        <IconButton icon={faTimes} variant="outline" />
      </Actionbar>
      <section className="px-8 py-4">
        <header className="flex justify-between items-center">
          <h4 className="text-lg flex items-center">
            <Icon
              icon={type.icon}
              color={type.color}
              size={24}
              className="mr-1"
            />
            {details.taskId}
          </h4>
          <select className="bg-gray-200 px-2 py-1 rounded-sm">
            <option>To Do</option>
          </select>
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
            className="w-full text-[21px] font-medium hover:bg-gray-100 py-1"
          />
        </fieldset>
        <fieldset className="mt-4">
          <label>Description</label>
          <textarea
            placeholder="Enter your description"
            className="text-base w-full h-40 hover:bg-gray-100 mt-2"
          />
        </fieldset>
        <fieldset>
          <label>Labels</label>
          <ul className="flex items-center gap-2">
            {["Frontend", "Backend"].map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </fieldset>
        <Tabs
          tabs={[
            {
              label: "Settings",
              content: <Settings />,
            },
            {
              label: "Content",
              content: <p>Comments</p>,
            },
            {
              label: "Comments",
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
      </section>
    </FormProvider>
  );
};

export default KanbanDetail;
