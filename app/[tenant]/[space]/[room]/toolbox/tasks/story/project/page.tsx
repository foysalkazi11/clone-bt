"use client";
import { useMutation, useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Tabs from "@atomic/ui/menu/tabs/Tabs.component";

import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { ISSUE_TYPES } from "@atomic/pages/toolbox/tasks/data/Backlog";
import {
  faShareNodes,
  faTimes,
  faArrowUpRightAndArrowDownLeftFromCenter,
  faEllipsis,
} from "@fortawesome/pro-regular-svg-icons";
import { faInfoCircle } from "@fortawesome/pro-solid-svg-icons";
import { EDIT_PROJECT, GET_PROJECT } from "@graphql/tasks.graphql";
import {
  IssueEnum,
  StoryTypeEnum,
  SpaceAccessEnum,
  EffortMethodEnum,
  ProjectTypeEnum,
} from "@type/graphql";
import React, {
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { defaultProject, TProject, projectSchema } from "./schema";
import { STORY_TYPE } from "@atomic/pages/toolbox/tasks/data/Story";
import Properties from "./partials/Properties";
import { format } from "date-fns";
import { debounce } from "utils/debounce";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const projectMeta = STORY_TYPE[StoryTypeEnum.Project];
interface ThemeDetailProps {
  params: Promise<Params>;
  searchParams: Promise<{ storyId: string; type: string }>;
}
const ThemeDetail = (props: ThemeDetailProps) => {
  const searchParams = use(props.searchParams);
  const methods = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: defaultProject,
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
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data } = useQuery(GET_PROJECT, {
    variables: {
      storyId,
    },
    skip: !storyId,
    onCompleted(data) {
      const story = data.getAStory;
      if (data) {
        methods.reset({
          name: story.name || "",
          criteria: story.criteria || "",
          story: story.story || "",
          author: story.createdBy?._id || "",
          owner: story.owner?._id || "",
          space: story.spaceId?.slug || "",
          access: story.access || SpaceAccessEnum.Public,
          effortMethod: story.effortMethod || EffortMethodEnum.Degree,
          projectType: story.projectType || ProjectTypeEnum.TeamAgile,
        });
        // Reset the initial mount flag after data loads
        isInitialMount.current = false;
      }
    },
  });
  const [editProject] = useMutation(EDIT_PROJECT);
  const onSubmit = useCallback(
    async (data: TProject) => {
      try {
        await editProject({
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
                effortMethod: data.effortMethod,
                projectType: data.projectType,
              },
            },
          },
        });
        methods.reset(methods.getValues(), {
          keepValues: true,
          keepDirty: false,
        });
      } catch (error) {
        console.error("Error in onSubmit:", error);
      }
    },
    [editProject, methods, storyId],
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
      debouncedSubmit();
    }
  }, [formValues, isDirty, errors, debouncedSubmit]);

  const project = data?.getAStory;
  return (
    <FormProvider {...methods}>
      <Actionbar
        title={project?.storyId || ""}
        titlePrefix={
          <Icon
            icon={projectMeta.icon}
            color={projectMeta.color}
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
                  type: searchParams.type,
                },
              }),
            )
          }
        />
      </Actionbar>
      <section className="p-6 h-[calc(100vh-(var(--header)*2))] overflow-auto scrollbar scrollbar-2">
        <fieldset className="mb-4">
          <input
            placeholder="Enter a title"
            className="w-full text-[21px] font-medium hover:bg-gray-100 py-1 text-black focus:outline-none placeholder-fg-dark"
            {...register("name")}
          />
        </fieldset>
        <fieldset className="mb-4">
          <label className="text-lg text-black font-bold">Story</label>
          <textarea
            placeholder="Enter your story"
            className="text-base w-full h-24 hover:bg-gray-100 mt-2 focus:outline-none py-1 appearance-none"
            {...register("story")}
          />
        </fieldset>
        <fieldset className="mb-4">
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
        {project && (
          <p className="text-base text-fg-light text-center">
            Created {format(project?.createdAt, "MMMM d, yyyy 'at' h:mm a")}{" "}
            <br />
            Updated {format(project?.updatedAt, "MMMM d, yyyy 'at' h:mm a")}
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

export default ThemeDetail;
