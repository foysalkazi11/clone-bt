"use client";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React, { Fragment, useEffect, useState } from "react";
import styles from "./page.module.scss";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faGear,
  faLineColumns,
  faSearch,
  faSquareKanban,
} from "@fortawesome/pro-regular-svg-icons";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { useQuery } from "@apollo/client";
import { BLOG_STATUS, GET_SPACES_FOR_BLOG_HUB } from "@graphql/blog.graphql";
import { GetAllUsersQuery, SpaceTypeForPublishedBlogEnum } from "@type/graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import ToggleCard from "@atomic/ui/button/tab/toggleCard.component";
import ToggleButton from "@atomic/ui/button/Toggle.component";
import Select, {
  TOption,
} from "@atomic/pages/toolbox/tasks/partials/forms/Select";
import { GET_USER_LIST } from "@graphql/user.graphql";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import getUserName from "utils/string/userName";
import DateRangePicker, { DateRange } from "@atomic/ui/forms/date-range";
import { useBlogFilter } from "./useBlogFilter";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import useDebounce from "hooks/useDebounce";
import { parseISO } from "date-fns";
import {
  COLLECTIONS,
  getUsers,
  POST_TYPE,
  STATES,
} from "@atomic/pages/toolbox/posts/data/filter";

const BlogHubRight = ({ params }: { params: Params }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialFilters = {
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
  };

  // const [filter, setFilter] = useBlogFilter();
  const [search, setSearch] = useState(initialFilters.search);
  const [user, setUser] = useState(initialFilters.user);
  const [type, setType] = useState(initialFilters.type);
  const [status, setStatus] = useState(initialFilters.status);
  const [collection, setCollection] = useState(initialFilters.collection);
  const [date, setDate] = useState<DateRange>(initialFilters.date);

  const dbSearch = useDebounce(search, 500);

  useEffect(() => {
    const params = new URLSearchParams();
    if (dbSearch) params.set("search", dbSearch);
    else params.delete("search");
    if (user) params.set("user", user);
    else params.delete("user");
    if (type) params.set("type", type);
    else params.delete("type");
    if (status.length > 0) status.forEach((s) => params.append("status", s));
    else params.delete("status");
    if (collection) params.set("collection", collection);
    else params.delete("collection");

    if (date && date.startDate && date.endDate) {
      params.set("date.startDate", date.startDate.toISOString());
      params.set("date.endDate", date.startDate.toISOString());
    } else {
      params.delete("date.startDate");
      params.delete("date.endDate");
    }

    router.replace(`?${params.toString()}`, {
      scroll: false,
    });
  }, [collection, date, dbSearch, router, status, type, user]);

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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </fieldset>
        <div className="relative flex gap-4">
          <DateRangePicker value={date} onChange={setDate} />
          <Select
            className="py-2 px-4 bg-gray-100 rounded-full"
            options={getUsers(data)}
            value={user}
            onChange={setUser}
          />
        </div>
        <div className="mb-8">
          <h4 className="uppercase font-medium text-fg-light mb-2">Type</h4>
          <ToggleButton
            fluid
            size={28}
            activeOption={type}
            onChange={setType}
            options={POST_TYPE}
          />
        </div>
        <div className="mb-8">
          <h4 className="uppercase font-medium text-fg-light mb-2">Status</h4>
          <div className="flex justify-center items-center gap-6">
            {STATES.map((state) => (
              <span key={state} className="flex items-center gap-1">
                <Checkbox
                  label={state}
                  checked={status.includes(state)}
                  onChange={(e) => {
                    const updated = e.target.checked
                      ? [...status, state]
                      : status.filter((s) => s !== state);
                    setStatus(updated);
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
                onClick={() => setCollection(collection.label)}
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
