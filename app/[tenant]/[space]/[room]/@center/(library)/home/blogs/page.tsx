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
import { FileBundleSortEnum, GetAllFeaturedBlogsQuery } from "@type/graphql";
import { useRouter, useSearchParams } from "next/navigation";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import Blog from "./partials/Blog";
import { parseISO } from "date-fns";

type BlogFragment = GetAllFeaturedBlogsQuery["getAllFeaturedBlogs"]["blogs"][0];
const BlogHub = () => {
  const router = useRouter();
  const navigate = useNavigation();
  const searchParams = useSearchParams();

  const initialFilters = useMemo(
    () => ({
      search: searchParams.get("search") || "",
      user: searchParams.get("user") || "",
      type: searchParams.get("type") || "",
      status: searchParams.getAll("status") || [],
      collection: searchParams.get("collection") || "",
      date: {
        startDate: searchParams.get("date.startDate")
          ? parseISO(searchParams.get("date.startDate")!)
          : null,
        endDate: searchParams.get("date.endDate")
          ? parseISO(searchParams.get("date.endDate")!)
          : null,
      },
    }),
    [searchParams],
  );

  const [view, setView] = useState<"list" | "card">("card");

  const { data } = useQuery(GET_SPACE_BLOGS, {
    variables: {
      input: {
        forCard: true,
        spaceId: "home",
        limit: 20,
        filter: {
          searchTerm: initialFilters.search,
        },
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
        <ul className="grid grid-cols-3 gap-4 mt-6">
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
