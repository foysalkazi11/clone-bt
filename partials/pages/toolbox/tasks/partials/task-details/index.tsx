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
import { StoryTypeEnum, TaskTypeEnum, SpaceAccessEnum } from "@type/graphql";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TTask, taskSchema, defaultTask } from "./schema";
import { STORY_TYPE } from "@atomic/pages/toolbox/tasks/data/Story";
import Settings from "./_partials/Settings";
import { format } from "date-fns";
import { debounce } from "utils/debounce";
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
    formState: { isDirty, errors },
  } = methods;

  const isInitialMount = useRef(true);
  const navigate = useNavigation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Debug form state
  useEffect(() => {
    if (isDirty) {
      console.log("Task form state changed:", {
        isDirty,
        errors,
        formValues: methods.getValues(),
      });
    }
  }, [isDirty, errors, methods]);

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
        console.log("Task data received:", story);
        methods.reset({
          name: story.name || "",
          description: story.description || "",
          labels: story.labels || [],
          assignee: story.assignee?._id || "",
          reporter: story.reporter?._id || "",
          priority: story.priority || null,
          sprintId: story.sprintId?._id || "",
          storyId: story.storyId?._id || undefined,
          epic: "",
          effort: "",
          access: story.access || SpaceAccessEnum.Public,
          projectStateId: story.projectStateId || "",
        });
        // Reset the initial mount flag after data loads
        isInitialMount.current = false;
      }
    },
  });
  const [editTask] = useMutation(EDIT_TASKS);
  const onSubmit = useCallback(
    async (data: TTask) => {
      if (!taskId) return;
      console.log("Task onSubmit called with data:", data);
      try {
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
                storyId: data.storyId || null,
                effort: data.effort,
                access: data.access,
                projectStateId: data.projectStateId,
              },
            },
          },
        });
        console.log("Task edit mutation completed successfully");
        methods.reset(methods.getValues(), {
          keepValues: true,
          keepDirty: false,
        });
      } catch (error) {
        console.error("Error in onSubmit:", error);
      }
    },
    [editTask, taskId],
  );

  const formValues = watch();

  // Debounced submit function
  const debouncedSubmit = useMemo(
    () =>
      debounce(async () => {
        if (isSubmitting) return;

        setIsSubmitting(true);
        try {
          await handleSubmit(onSubmit)();
        } finally {
          setIsSubmitting(false);
        }
      }, 1000), // 1 second delay
    [handleSubmit, onSubmit, isSubmitting],
  );

  // Effect to trigger submission when values change
  useEffect(() => {
    // Skip the first render
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Only submit if the form is dirty (has changes) and no validation errors
    if (isDirty && Object.keys(errors).length === 0) {
      console.log("Task form is dirty and valid, triggering submission");
      debouncedSubmit();
    } else if (isDirty) {
      console.log("Task form is dirty but has errors:", errors, formValues);
    }
  }, [formValues, isDirty, errors, debouncedSubmit]);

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
            Created {format(task?.createdAt, "MMMM d, yyyy 'at' h:mm a")} <br />
            Updated {format(task?.updatedAt, "MMMM d, yyyy 'at' h:mm a")}
          </p>
        )}

        {/* Auto-save indicator */}
        {isDirty && (
          <div className="mt-2 text-sm text-gray-600">
            {isSubmitting ? "Saving..." : "Changes will be saved automatically"}
          </div>
        )}
      </section>
    </FormProvider>
  );
};

export default TaskDetail;
