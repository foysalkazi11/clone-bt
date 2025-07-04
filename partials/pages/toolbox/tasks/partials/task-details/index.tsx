"use client";
import { useMutation, useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Tabs from "@atomic/ui/menu/tabs/Tabs.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faEllipsis,
  faShareNodes,
  faTimes,
  faArrowUpRightAndArrowDownLeftFromCenter,
} from "@fortawesome/pro-regular-svg-icons";
import { faInfoCircle } from "@fortawesome/pro-solid-svg-icons";
import {
  EDIT_MEGADO,
  EDIT_TASKS,
  GET_ALL_PROJECT_STATE,
  GET_TASK,
} from "@graphql/tasks.graphql";
import { StoryTypeEnum, TaskTypeEnum } from "@type/graphql";
import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TTask, taskSchema, defaultTask } from "./schema";
import { STORY_TYPE } from "@atomic/pages/toolbox/tasks/data/Story";
import Settings from "./_partials/Settings";
import { format } from "date-fns";
import useDebounce from "hooks/utils/useDebounceFn";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import useTicketDetail from "@atomic/pages/toolbox/tasks/hooks/useTicketDetail";
import { ISSUE_TYPES } from "@atomic/pages/toolbox/tasks/data/Backlog";
import Related from "./_partials/Related";

const TaskDetail = () => {
  const params = useParams<
    Params & {
      project: string;
    }
  >();
  const searchParams = useSearchParams();
  const taskId = useTicketDetail();
  const methods = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: defaultTask,
  });
  const {
    register,
    handleSubmit,
    watch,
    formState: { isDirty },
  } = methods;

  const isInitialMount = useRef(true);
  const navigate = useNavigation();

  const { data: states } = useQuery(GET_ALL_PROJECT_STATE, {
    variables: {
      projectId: params.project,
    },
  });
  const { data } = useQuery(GET_TASK, {
    variables: {
      taskId: taskId!,
    },
    skip: !taskId,
    onCompleted(data) {
      const story = data.getATask;
      if (data) {
        methods.reset({
          name: story.name,
          description: story.description,
          labels: story.labels || [],
          assignee: story.assignee?._id,
          reporter: story.reporter?._id,
          priority: story.priority,
          sprintId: story.sprintId._id,
          storyId: story.storyId?._id || "",
          epic: "",
          effort: "",
          access: story.access,
          projectStateId: story.projectStateId,
        });
      }
    },
  });
  const [editTask] = useMutation(EDIT_TASKS);
  const onSubmit = useCallback(
    async (data: TTask) => {
      if (!taskId) return;
      await editTask({
        variables: {
          input: {
            editId: taskId,
            createEditTask: {
              name: data.name,
              description: data.description,
              labels: data.labels,
              assignee: data.assignee,
              reporter: data.reporter,
              priority: data.priority,
              sprintId: data.sprintId,
              storyId: data.storyId,
              effort: data.effort,
              access: data.access,
              projectStateId: data.projectStateId,
            },
          },
        },
      });
      methods.reset(methods.getValues(), {
        keepValues: true,
        keepDirty: false,
      });
    },
    [editTask, methods, taskId],
  );

  const formValues = watch();
  const submitHandler = useMemo(
    () => handleSubmit(onSubmit),
    [handleSubmit, onSubmit],
  );
  const debouncedSubmit = useDebounce(submitHandler, 500);

  // Effect to trigger submission when values change
  useEffect(() => {
    // Skip the first render
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Only submit if the form is dirty (has changes)
    if (isDirty) {
      debouncedSubmit();
    }
  }, [formValues, debouncedSubmit, isDirty]);

  const task = data?.getATask;
  if (!task || !taskId) return <p>Loading</p>;
  const taskType = ISSUE_TYPES[task.type];
  return (
    <FormProvider {...methods}>
      <Actionbar
        title={task.taskId}
        titlePrefix={
          <Icon
            icon={taskType.icon}
            color={taskType.color}
            size={24}
            className="mr-2"
          />
        }
      >
        <IconButton
          icon={faArrowUpRightAndArrowDownLeftFromCenter}
          className="mr-2"
        />
        <IconButton icon={faShareNodes} className="mr-2" />
        <IconButton icon={faEllipsis} className="mr-2" />
        <IconButton
          icon={faTimes}
          variant="outline"
          onClick={() =>
            navigate.push(
              navigate.toSpace({
                page: routes.library.tasks,
                queryParams: {
                  type: searchParams.get("type") || "",
                },
              }),
            )
          }
        />
      </Actionbar>
      <section className="p-6 h-[calc(100vh-(var(--header)*2))] overflow-auto scrollbar scrollbar-2">
        <fieldset className="text-center">
          <select
            className="outline-none bg-gray-100 p-2 rounded-md"
            value={methods.getValues("projectStateId")}
            {...register("projectStateId")}
          >
            {states?.getAllProjectState.map((state) => (
              <option key={state._id} value={state._id}>
                {state.stateName}
              </option>
            ))}
          </select>
        </fieldset>
        <fieldset className="mt-1">
          <input
            placeholder="Enter a title"
            className="w-full text-[21px] font-medium hover:bg-gray-100 py-1 text-black focus:outline-none placeholder-fg-dark"
            {...register("name")}
          />
        </fieldset>
        <fieldset className="mt-4">
          <label className="text-lg text-black font-bold">Description</label>
          <textarea
            placeholder="Write your description"
            className="text-base w-full h-24 hover:bg-gray-100 mt-2 focus:outline-none py-1 appearance-none"
            {...register("description")}
          />
        </fieldset>
        <fieldset className="my-4">
          <label className="text-base text-black font-medium">Label</label>
          <ul className="flex gap-2 mt-2">
            {["Frontend", "Backend"].map((label) => (
              <li key={label} className="bg-gray-100 py-1 px-2 rounded-2xl">
                <span className="text-base text-black">{label}</span>
              </li>
            ))}
          </ul>
        </fieldset>
        <Tabs
          className="py-2"
          tabs={[
            {
              label: "Settings",
              content: <Settings />,
            },
            {
              label: "Streams",
              content: <p>Comments</p>,
            },
            {
              label: "Content",
              content: <p>Comments</p>,
            },
            {
              label: "Related",
              content: (
                <Related ticketId={taskId} taskType={TaskTypeEnum.Task} />
              ),
            },
          ]}
        />
        {task && (
          <p className="text-base text-fg-light text-center">
            Created {format(task?.createdAt, "MMMM d, yyyy 'at' h:mm a")} <br />
            Updated {format(task?.updatedAt, "MMMM d, yyyy 'at' h:mm a")}
          </p>
        )}
      </section>
    </FormProvider>
  );
};

export default TaskDetail;
