"use client";
import { useMutation, useLazyQuery } from "@apollo/client";
import AccordionGeneral from "@atomic/atoms/Accordion/AccordionGeneral.Component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { AccordionHeader } from "@atomic/pages/dashboard/Dashboard";
import RecentSpaces from "@atomic/pages/dashboard/dashboardComponents/RecentSpaces.component";
import { STORY_TYPE } from "@atomic/pages/toolbox/tasks/data/Story";
import { TStory } from "@atomic/pages/toolbox/tasks/types";
import {
  faCommentLines,
  faInfoCircle,
  faPlus,
} from "@fortawesome/pro-light-svg-icons";
import {
  faChevronDown,
  faChevronUp,
  faEllipsisV,
} from "@fortawesome/pro-solid-svg-icons";
import { CREATE_STORY, GET_ALL_STORY } from "@graphql/tasks.graphql";
import { StoryTypeEnum } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import router from "next/router";
import React, { Fragment, useState } from "react";
import routes from "routes";

const Tasks = () => {
  const params = useParams<Params>();
  const [showAddForm, setShowAddForm] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const navigation = useNavigation();
  const [getStories, { data, loading }] = useLazyQuery(GET_ALL_STORY, {
    variables: {
      space: params.space,
      limit: showAllProjects ? 100 : 3,
      page: 1,
      room: params.room !== "" ? params.room : "",
      storyType: StoryTypeEnum.Project,
    },
  });

  // Execute query when component mounts and when showAllProjects changes
  React.useEffect(() => {
    getStories({
      variables: {
        space: params.space,
        limit: showAllProjects ? 100 : 3,
        page: 1,
        room: params.room !== "" ? params.room : "",
        storyType: StoryTypeEnum.Project,
      },
    });
  }, [showAllProjects, params.space, params.room, getStories]);

  console.log(showAllProjects);
  const handleViewAllToggle = () => {
    setShowAllProjects(!showAllProjects);
  };

  if (showAddForm)
    return <StoryFormOptions onClose={() => setShowAddForm(false)} />;
  return (
    <Fragment>
      <Actionbar title="Projects">
        <IconButton
          icon={faPlus}
          variant="outline"
          onClick={() => setShowAddForm(true)}
        />
      </Actionbar>
      <section className="p-6">
        <AccordionGeneral
          customHeader={(expanded, setExpanded) => (
            <AccordionHeader
              icon={STORY_TYPE[StoryTypeEnum.Project].icon}
              label={showAllProjects ? "All Projects" : "Recent Projects"}
              expanded={expanded}
              setExpanded={setExpanded}
            />
          )}
          expandByDefault
        >
          <ul className="grid grid-cols-3 gap-2 mt-4">
            {loading ? (
              <li className="col-span-3 text-center py-4">
                Loading projects...
              </li>
            ) : (
              data?.getAllStories.stories.map((project) => (
                <li className="" key={project._id}>
                  <Link
                    href={navigation.toSpace({
                      page: routes.library.tasks,
                      extension: [project._id, "backlog"],
                    })}
                  >
                    <img
                      src="https://bigtopa-bucket.s3.amazonaws.com/processed_images/poily/DO_001_tbn.png"
                      alt={project.name}
                    />
                    <h4 className="text-sm">{project.name}</h4>
                  </Link>
                </li>
              ))
            )}
          </ul>
          <footer className="text-center mt-2">
            <button onClick={handleViewAllToggle}>
              {showAllProjects ? "Show Recent" : "View All"}
              <Icon
                icon={showAllProjects ? faChevronUp : faChevronDown}
                className="ml-2"
                color="primary"
              />
            </button>
          </footer>
        </AccordionGeneral>
      </section>
    </Fragment>
  );
};

export default Tasks;

const StoryFormOptions = ({ onClose }: { onClose: () => void }) => {
  const params = useParams<Params>();
  const searchParams = useSearchParams();
  const navigate = useNavigation();

  const type = searchParams.get("type") || "tasks";

  const [createStory] = useMutation(CREATE_STORY, {
    update(cache, { data }) {
      const newStory = data?.createNewStory;
      if (!newStory) return;
      const variables = {
        space: params.space,
        limit: 100,
      };
      const cachedStories = cache.readQuery({
        query: GET_ALL_STORY,
        variables,
      });
      if (!cachedStories) return;
      const getAllStories = cachedStories.getAllStories;
      const story: TStory & { id?: string } = {
        __typename: newStory.__typename,
        _id: newStory._id,
        id: newStory._id,
        name: newStory.name,
        storyType: newStory.storyType,
        story: newStory.story,
        vision: newStory.vision,
      };
      console.log(story, cachedStories.getAllStories.stories);
      cache.writeQuery({
        query: GET_ALL_STORY,
        variables,
        data: {
          getAllStories: {
            ...getAllStories,
            stories: [story, ...getAllStories.stories],
          },
        },
      });
    },
  });
  const onCreateStory = async (slug: string, storyType: StoryTypeEnum) => {
    const response = await createStory({
      variables: {
        input: {
          space: params.space,
          name: "Untitled",
          storyType,
          projectKey: {
            key: "BIG",
            startFrom: 0,
          },
        },
      },
    });
    const storyId = response.data?.createNewStory._id;
    if (!storyId) return;
    navigate.push(
      navigate.toSpace({
        page: routes.library.tasks,
        extension: ["story", slug],
        queryParams: {
          type,
          storyId,
        },
      }),
    );
  };

  return (
    <Fragment>
      <Actionbar onCustomBack={onClose} title="Create Story" />
      <section className="p-6">
        <p className="mb-6 text-fg-dark text-lg">
          What type of story would you like to create?
        </p>
        <ul>
          {Object.entries(STORY_TYPE).map(([key, value]) => (
            <li key={key} className="border border-bg-dark rounded-lg p-4 mb-4">
              <button
                onClick={() => onCreateStory(value.slug, key as StoryTypeEnum)}
              >
                <h3 className="flex items-center gap-2 text-xl justify-center text-fg-dark mb-3">
                  <Icon icon={value.icon} color={value.color} size={30} />
                  {value.label}
                </h3>
                <p className="text-sm text-fg-light">{value.description}</p>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </Fragment>
  );
};
