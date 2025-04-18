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
import { EDIT_THEME, GET_THEME } from "@graphql/tasks.graphql";
import { IssueEnum, StoryTypeEnum } from "@type/graphql";
import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { defaultTheme, themeSchema, TTheme } from "./schema";
import { STORY_TYPE } from "@atomic/pages/toolbox/tasks/data/Story";
import Properties from "./partials/Properties";
import { format } from "date-fns";
import useDebounce from "hooks/utils/useDebounceFn";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const themeMeta = STORY_TYPE[StoryTypeEnum.Theme];
interface ThemeDetailProps {
  params: Params;
  searchParams: {
    storyId: string;
    type: string;
  };
}
const ThemeDetail = ({ searchParams }: ThemeDetailProps) => {
  const methods = useForm({
    resolver: zodResolver(themeSchema),
    defaultValues: defaultTheme,
  });
  const {
    register,
    handleSubmit,
    watch,
    formState: { isDirty },
  } = methods;

  const isInitialMount = useRef(true);
  const storyId = searchParams.storyId;
  const navigate = useNavigation();

  const { data } = useQuery(GET_THEME, {
    variables: {
      storyId,
    },
    skip: !storyId,
    onCompleted(data) {
      const story = data.getAStory;
      if (data) {
        methods.reset({
          name: story.name,
          mission: story.mission,
          vision: story.vision,
          goal: story.goal,
          author: story.createdBy?._id,
          owner: story.owner?._id,
          space: story.spaceId?.slug,
          access: story.access!,
        });
      }
    },
  });
  const [editTheme] = useMutation(EDIT_THEME);
  const onSubmit = useCallback(
    async (data: TTheme) => {
      await editTheme({
        variables: {
          input: {
            editId: storyId,
            createEditStory: {
              name: data.name,
              mission: data.mission,
              vision: data.vision,
              goal: data.goal,
              author: data.author,
              owner: data.owner,
              access: data.access,
            },
          },
        },
      });
      methods.reset(methods.getValues(), {
        keepValues: true,
        keepDirty: false,
      });
    },

    [editTheme, methods, storyId],
  );

  const formValues = watch();
  console.log(formValues);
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

  const theme = data?.getAStory;
  return (
    <FormProvider {...methods}>
      <Actionbar
        title="About Theme"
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
              icon={themeMeta.icon}
              color={themeMeta.color}
              size={24}
              className="mr-1"
            />
            {theme?.id}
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
            {...register("name")}
          />
        </fieldset>
        <fieldset className="mt-4">
          <label className="text-lg text-black font-bold">Vision</label>
          <textarea
            placeholder="Enter your vision"
            className="text-base w-full h-24 hover:bg-gray-100 mt-2 focus:outline-none py-1 appearance-none"
            {...register("vision")}
          />
        </fieldset>
        <fieldset className="mt-1">
          <label className="text-lg text-black font-bold">Mission</label>
          <textarea
            placeholder="Enter your mission"
            className="text-base w-full h-24 hover:bg-gray-100 mt-2 focus:outline-none py-1"
            {...register("mission")}
          />
        </fieldset>
        <fieldset className="mt-1 mb-4">
          <label className="text-lg text-black font-bold">Goal</label>
          <textarea
            placeholder="Enter your goal"
            className="text-base w-full h-40 hover:bg-gray-100 mt-2 focus:outline-none py-1"
            {...register("goal")}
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
        {theme && (
          <p className="text-base text-fg-light text-center">
            Created {format(theme?.createdAt, "MMMM d, yyyy 'at' h:mm a")}{" "}
            <br />
            Updated {format(theme?.updatedAt, "MMMM d, yyyy 'at' h:mm a")}
          </p>
        )}
      </section>
    </FormProvider>
  );
};

export default ThemeDetail;
