"use client";
import { useMutation, useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Tabs from "@atomic/ui/menu/tabs/Tabs.component";

import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { ISSUE_TYPES } from "@atomic/pages/toolbox/tasks/data/Backlog";
import {
  faEllipsisV,
  faShareNodes,
  faTimes,
  faUpRightAndDownLeftFromCenter,
} from "@fortawesome/pro-regular-svg-icons";
import { faInfoCircle } from "@fortawesome/pro-solid-svg-icons";
import {
  EDIT_MEGADO,
  EDIT_PROJECT,
  EDIT_THEME,
  EDIT_TODO,
  GET_MEGADO,
  GET_PROJECT,
  GET_THEME,
  GET_TODO,
} from "@graphql/tasks.graphql";
import { IssueEnum, StoryTypeEnum } from "@type/graphql";
import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { defaultTodo, TTodo, todoSchema } from "./schema";
import { STORY_TYPE } from "@atomic/pages/toolbox/tasks/data/Story";
import Properties from "./partials/Properties";
import { format } from "date-fns";
import useDebounce from "hooks/utils/useDebounceFn";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const todoMeta = STORY_TYPE[StoryTypeEnum.Todo];
interface TodoDetailsProps {
  params: Params;
  searchParams: {
    storyId: string;
    type: string;
  };
}
const TodoDetails = ({ searchParams }: TodoDetailsProps) => {
  const methods = useForm({
    resolver: zodResolver(todoSchema),
    defaultValues: defaultTodo,
  });
  const {
    register,
    handleSubmit,
    watch,
    formState: { isDirty, errors },
  } = methods;

  const isInitialMount = useRef(true);
  const storyId = searchParams.storyId;
  const navigate = useNavigation();

  const { data } = useQuery(GET_TODO, {
    variables: {
      storyId,
    },
    skip: !storyId,
    onCompleted(data) {
      const story = data.getAStory;
      if (data) {
        methods.reset({
          name: story.name,
          criteria: story.criteria,
          story: story.story,
          author: story.createdBy?._id,
          owner: story.owner?._id,
          parentId: story.parentId?._id,
          access: story.access!,
          effortEstimate: story.effortEstimate || "",
        });
      }
    },
  });
  const [editTodo] = useMutation(EDIT_TODO);
  const onSubmit = useCallback(
    async (data: TTodo) => {
      await editTodo({
        variables: {
          input: {
            editId: storyId,
            createEditStory: {
              name: data.name,
              author: data.author,
              owner: data.owner,
              access: data.access,
              criteria: data.criteria,
              story: data.story,
              effortEstimate: data.effortEstimate,
              parentId: data.parentId,
            },
          },
        },
      });
      methods.reset(methods.getValues(), {
        keepValues: true,
        keepDirty: false,
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [editTodo, storyId],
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

  const todo = data?.getAStory;
  const progress = todo?.progress.percentage || 0;
  return (
    <FormProvider {...methods}>
      <Actionbar
        title="About Todo"
        titlePrefix={
          <Icon icon={faInfoCircle} color="primary" className="mr-2" />
        }
      >
        <IconButton
          icon={faTimes}
          variant="outline"
          onClick={() =>
            navigate.push(
              navigate.toSpace({
                page: routes.library.tasks,
                queryParams: {
                  type: searchParams.type,
                },
              }),
            )
          }
        />
      </Actionbar>
      <section className="p-6 h-[calc(100vh-(var(--header)*2))] overflow-auto scrollbar scrollbar-2">
        <header className="flex justify-between items-center">
          <h4 className="text-xl flex items-center text-fg-dark">
            <Icon
              icon={todoMeta.icon}
              color={todoMeta.color}
              size={24}
              className="mr-1"
            />
            {todo?.id}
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
        <div className="flex items-center gap-2 mt-6 mb-6">
          <p className="text-black">{progress}%</p>
          <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
            <div
              className="bg-primary h-2.5 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="min-w-14 text-black">
            {todo?.progress.done || 0} of {todo?.progress.total || 0}
          </p>
        </div>
        <fieldset className="mt-4">
          <input
            placeholder="Enter a title"
            className="w-full text-[21px] font-medium hover:bg-gray-100 py-1 text-black focus:outline-none placeholder-fg-dark"
            {...register("name")}
          />
        </fieldset>
        <fieldset className="mt-4">
          <label className="text-lg text-black font-bold">Story</label>
          <textarea
            placeholder="Enter your story"
            className="text-base w-full h-24 hover:bg-gray-100 mt-2 focus:outline-none py-1 appearance-none"
            {...register("story")}
          />
        </fieldset>
        <fieldset className="mt-1 mb-4">
          <label className="text-lg text-black font-bold">
            Acceptance Criteria
          </label>
          <textarea
            placeholder="Write down your criteria"
            className="text-base w-full h-40 hover:bg-gray-100 mt-2 focus:outline-none py-1"
            {...register("criteria")}
          />
        </fieldset>
        <Tabs
          className="py-2"
          tabs={[
            {
              label: "Properties",
              content: <Properties />,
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
              content: <p>Comments</p>,
            },
          ]}
        />
        {todo && (
          <p className="text-base text-fg-light text-center">
            Created {format(todo?.createdAt, "MMMM d, yyyy 'at' h:mm a")} <br />
            Updated {format(todo?.updatedAt, "MMMM d, yyyy 'at' h:mm a")}
          </p>
        )}
      </section>
    </FormProvider>
  );
};

export default TodoDetails;
