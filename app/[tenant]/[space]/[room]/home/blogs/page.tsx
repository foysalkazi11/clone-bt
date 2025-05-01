"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React, { Fragment } from "react";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faGear, faSearch } from "@fortawesome/pro-regular-svg-icons";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { useQuery } from "@apollo/client";
import { BLOG_STATUS } from "@graphql/blog.graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import ToggleButton from "@atomic/ui/button/Toggle.component";
import Select from "@atomic/pages/toolbox/tasks/partials/forms/Select";
import { GET_USER_LIST } from "@graphql/user.graphql";
import DateRangePicker from "@atomic/ui/forms/date-range";
import {
  COLLECTIONS,
  getUsers,
  POST_TYPE,
  STATES,
} from "@atomic/pages/toolbox/posts/data/filter";
import { useBlogFilters } from "@atomic/pages/toolbox/posts/hooks/useBlogFilter";
import { BlogTypeEnum } from "@type/graphql";

const BlogHubRight = ({ params }: { params: Params }) => {
  const { filters, dispatch } = useBlogFilters();

  const { data } = useQuery(GET_USER_LIST, {
    variables: {
      input: {
        spaceId: params.space,
        roomId: params.room !== "" ? params.room : "",
        getAll: true,
      },
    },
  });

  const { data: blogStatus } = useQuery(BLOG_STATUS, {
    variables: {
      input: {
        spaceId: params.space,
        roomSlug: params.room !== "room" ? params.room : "",
      },
    },
  });

  return (
    <Fragment>
      <Actionbar title="Discovery">
        <IconButton icon={faGear} variant="outline" />
      </Actionbar>
      <section className="p-6">
        <fieldset className="border rounded-md flex items-center gap-2 px-2 focus-within:outline focus-within:outline-2 focus-within:outline-secondary mb-8">
          <Icon icon={faSearch} />
          <input
            className="flex-1 h-full focus:outline-none py-3"
            placeholder="Search post..."
            value={filters.search}
            onChange={(e) =>
              dispatch({ type: "SET_SEARCH", payload: e.target.value })
            }
          />
        </fieldset>
        <div className="relative flex gap-4 mb-8">
          <DateRangePicker
            inputClassName="py-2 px-4 rounded-full"
            placeholder="Date"
            value={filters.date}
            onChange={(date) => dispatch({ type: "SET_DATE", payload: date })}
          />
          <Select
            className="py-2 px-4 bg-gray-100 text-gray-400 rounded-full"
            options={getUsers(data)}
            value={filters.user}
            onChange={(user) => dispatch({ type: "SET_USER", payload: user })}
          />
        </div>
        <div className="mb-8">
          <h4 className="uppercase font-medium text-fg-light mb-2">Type</h4>
          <ToggleButton
            fluid
            size={28}
            options={POST_TYPE}
            activeOption={filters.type}
            onChange={(type) =>
              dispatch({ type: "SET_TYPE", payload: type as BlogTypeEnum })
            }
          />
        </div>
        <div className="mb-8">
          <h4 className="uppercase font-medium text-fg-light mb-2">Status</h4>
          <div className="flex justify-center items-center gap-6">
            {STATES.map((state) => (
              <span key={state} className="flex items-center gap-1">
                <Checkbox
                  label={state}
                  checked={filters.status.includes(state)}
                  onChange={(e) => {
                    const updated = e.target.checked
                      ? [...filters.status, state]
                      : filters.status.filter((s) => s !== state);
                    dispatch({ type: "SET_STATUS", payload: updated });
                  }}
                />
                <i className="text-xs block h-4 px-1 text-center bg-gray-200 rounded-md">
                  {(blogStatus &&
                    (blogStatus.getBlogStatusInfo as any)[
                      `${state.toLowerCase()}Count`
                    ]) ||
                    0}
                </i>
              </span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="uppercase font-medium text-fg-light">
            Smart Collections
          </h4>
          <ul className="mt-2">
            {COLLECTIONS.map((collection) => (
              <li
                key={collection.label}
                className="flex items-center gap-2 hover:bg-gray-100 cursor-pointer py-2 mb-1"
                onClick={() =>
                  dispatch({
                    type: "SET_COLLECTION",
                    payload: collection.value,
                  })
                }
              >
                <span className="h-10 w-10 bg-gray-200 rounded-md" />
                <div>
                  <h6 className="text-fg-dark font-medium text-sm">
                    {collection.label}
                  </h6>
                  <p className="text-xs text-fg-light font-medium">
                    {collection.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Fragment>
  );
};

export default BlogHubRight;
