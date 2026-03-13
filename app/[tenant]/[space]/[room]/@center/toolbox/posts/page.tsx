"use client";
import React, { Fragment, use, useMemo, useState } from "react";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faMessageEdit } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faBars, faGrid2, faTimes } from "@fortawesome/pro-solid-svg-icons";
import { faEllipsisV } from "@fortawesome/pro-light-svg-icons";
import { useQuery } from "@apollo/client";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import {
  BlogStatusEnum,
  BlogTypeEnum,
  FileBundleSortEnum,
  GetAllFeaturedBlogsQuery,
  SmartCollectionEnum,
} from "@type/graphql";
import { useRouter, useSearchParams } from "next/navigation";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import Blog from "./_partials/Blog";
import { parseISO } from "date-fns";
import { useBlogFilters } from "@atomic/pages/toolbox/posts/hooks/useBlogFilter";
import Select from "@atomic/pages/toolbox/tasks/partials/forms/Select";
import {
  getCollections,
  getPostType,
  getStatus,
  STATE_DICTIONARY,
} from "@atomic/pages/toolbox/posts/data/filter";
import { GET_USER_LIST } from "@graphql/user.graphql";
import DateRangePicker from "@atomic/ui/forms/date-range";
import UserSelect from "@atomic/ui/users/Select";
import Unselect from "@atomic/ui/forms/select/Unselect";

type BlogFragment = GetAllFeaturedBlogsQuery["getAllFeaturedBlogs"]["blogs"][0];
const BlogHub = (props: { params: Promise<Params> }) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const router = useRouter();
  const navigate = useNavigation();
  const { filters, dispatch } = useBlogFilters();
  console.log(filters);

  const [view, setView] = useState<"list" | "card">("card");

  const { data } = useQuery(GET_SPACE_BLOGS, {
    variables: {
      input: {
        forCard: true,
        spaceId: params.space,
        roomSlug: params.room !== "room" ? params.room : "",
        limit: 20,
        filter: {
          searchTerm: filters.search,
          blogType: filters.type,
          blogStatus: filters.status,
          userId: filters.user,
          smartCollection: filters.collection,
        },
      },
    },
  });

  return (
    <Fragment>
      <Actionbar
        title="Posts"
        titlePrefix={
          <Icon
            icon={faMessageEdit}
            size={24}
            color="primary"
            className="mr-2"
          />
        }
        onCustomBack={() => {
          router.push(
            navigate.toSpace({
              page: routes.library.stream,
              keepContext: true,
            }),
          );
        }}
      >
        <IconButton icon={faEllipsisV} variant="outline" />
      </Actionbar>
      <section className="p-6 h-[calc(100vh-(60px+60px))] scrollbar scrollbar-1 overflow-auto">
        <div className="flex justify-between items-center">
          <span>{data?.getAllSpaceBlogs.total} Results</span>
          <div>
            <Icon icon={faBars} className="mr-2" />
            <Icon icon={faGrid2} color="primary" />
          </div>
          <SortBy sortBy={FileBundleSortEnum.Ascending} onChange={() => {}} />
        </div>
        <div className="flex flex-wrap gap-2 my-6">
          {filters.date.startDate && filters.date.endDate && (
            <Unselect
              onClose={() =>
                dispatch({
                  type: "SET_DATE",
                  payload: {
                    startDate: null,
                    endDate: null,
                  },
                })
              }
            >
              <DateRangePicker
                inputClassName="p-2"
                value={filters.date}
                onChange={(date) =>
                  dispatch({ type: "SET_DATE", payload: date })
                }
              />
            </Unselect>
          )}
          {filters.type && (
            <Unselect
              onClose={() =>
                dispatch({ type: "SET_TYPE", payload: BlogTypeEnum.All })
              }
            >
              <Select
                className="bg-gray-100 py-2 px-2"
                options={getPostType()}
                value={filters.type}
                onChange={(type) =>
                  dispatch({ type: "SET_TYPE", payload: type as BlogTypeEnum })
                }
              />
            </Unselect>
          )}
          {filters.status.length > 0 && (
            <Unselect
              onClose={() => dispatch({ type: "SET_STATUS", payload: [] })}
            >
              <Select
                multiple
                maxDisplayItems={1}
                className="bg-gray-100 py-2 px-2"
                options={getStatus()}
                values={filters.status}
                onChangeMultiple={(statuses) => {
                  dispatch({
                    type: "SET_STATUS",
                    payload: statuses as BlogStatusEnum[],
                  });
                }}
              />
            </Unselect>
          )}
          {filters.user && (
            <Unselect
              onClose={() => dispatch({ type: "SET_USER", payload: "" })}
            >
              <UserSelect
                className="p-2 bg-gray-100 "
                value={filters.user}
                onChange={(user) =>
                  dispatch({ type: "SET_USER", payload: user })
                }
              />
            </Unselect>
          )}
          {filters.collection && (
            <Unselect
              onClose={() =>
                dispatch({
                  type: "SET_COLLECTION",
                  payload: SmartCollectionEnum.Recommended,
                })
              }
            >
              <Select
                className="p-2 bg-gray-100 "
                options={getCollections()}
                value={filters.collection}
                onChange={(colletion) =>
                  dispatch({
                    type: "SET_COLLECTION",
                    payload: colletion as SmartCollectionEnum,
                  })
                }
              />
            </Unselect>
          )}
        </div>
        <ul className="grid grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {data?.getAllSpaceBlogs.blogs.map((blog) => (
            <Blog
              key={blog._id}
              {...blog}
              href={navigate.toSpace({
                page: routes.library.blogs,
                extension: [blog._id],
                keepContext: true,
              })}
            />
          ))}
        </ul>
      </section>
    </Fragment>
  );
};

export default BlogHub;
