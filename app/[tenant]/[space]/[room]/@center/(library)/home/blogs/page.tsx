"use client";
import React, { Fragment, useMemo, useState } from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faMessageEdit } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faGrid, faList } from "@fortawesome/pro-solid-svg-icons";
import { faEllipsisV } from "@fortawesome/pro-light-svg-icons";
import { useQuery } from "@apollo/client";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import {
  BlogTypeEnum,
  FileBundleSortEnum,
  GetAllFeaturedBlogsQuery,
  SmartCollectionEnum,
} from "@type/graphql";
import { useRouter, useSearchParams } from "next/navigation";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import Blog from "./partials/Blog";
import { parseISO } from "date-fns";
import { useBlogFilters } from "@atomic/pages/toolbox/posts/hooks/useBlogFilter";
import Select from "@atomic/pages/toolbox/tasks/partials/forms/Select";
import {
  getCollections,
  getPostType,
  getStatus,
  getUsers,
  POST_TYPE,
} from "@atomic/pages/toolbox/posts/data/filter";
import { GET_USER_LIST } from "@graphql/user.graphql";
import DateRangePicker from "@atomic/ui/forms/date-range";

type BlogFragment = GetAllFeaturedBlogsQuery["getAllFeaturedBlogs"]["blogs"][0];
const BlogHub = ({ params }: { params: Params }) => {
  const router = useRouter();
  const navigate = useNavigation();
  const { filters, dispatch } = useBlogFilters();
  console.log(filters);

  const [view, setView] = useState<"list" | "card">("card");

  const { data } = useQuery(GET_SPACE_BLOGS, {
    variables: {
      input: {
        forCard: true,
        spaceId: "home",
        limit: 20,
        filter: {
          searchTerm: filters.search,
          blogType: filters.type,
          userId: filters.user,
          smartCollection: filters.collection,
        },
      },
    },
  });

  const { data: users } = useQuery(GET_USER_LIST, {
    variables: {
      input: {
        spaceId: params.space,
        roomId: params.room !== "" ? params.room : "",
        getAll: true,
      },
    },
  });

  return (
    <Fragment>
      <Actionbar
        title="Blogs"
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
      <section className="p-6 scrollbar scrollbar-1 overflow-auto">
        <div className="flex justify-between items-center">
          <span>{data?.getAllSpaceBlogs.total} Results</span>
          <div>
            <Icon icon={faList} className="mr-2" />
            <Icon icon={faGrid} color="primary" />
          </div>
          <SortBy sortBy={FileBundleSortEnum.Ascending} onChange={() => {}} />
        </div>
        <div className="flex flex-wrap gap-2 my-6">
          {filters.date.startDate && filters.date.endDate && (
            <DateRangePicker
              inputClassName="p-2"
              value={filters.date}
              onChange={(date) => dispatch({ type: "SET_DATE", payload: date })}
            />
          )}
          {filters.type && (
            <Select
              className="bg-gray-100 py-2 px-2"
              options={getPostType()}
              value={filters.type}
              onChange={(type) =>
                dispatch({ type: "SET_TYPE", payload: type as BlogTypeEnum })
              }
            />
          )}
          {filters.status.length > 0 && (
            <Select
              className="bg-gray-100 py-2 px-2"
              options={getStatus()}
              value={filters.status[0]}
            />
          )}
          {filters.user && (
            <Select
              className="p-2 bg-gray-100 "
              options={getUsers(users)}
              value={filters.user}
              onChange={(user) => dispatch({ type: "SET_USER", payload: user })}
            />
          )}
          {filters.collection && (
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
          )}
        </div>
        <ul className="grid grid-cols-3 gap-4">
          {data?.getAllSpaceBlogs.blogs.map((blog) => (
            <Blog
              key={blog._id}
              {...blog}
              href={navigate.toSpace({
                page: routes.library.blogs,
                extension: [blog._id, "comments"],
              })}
            />
          ))}
        </ul>
      </section>
    </Fragment>
  );
};

export default BlogHub;
