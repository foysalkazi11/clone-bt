import { useQuery } from "@apollo/client";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import React, { Fragment, useState } from "react";
import styles from "./BlogList.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import { useSpace } from "context/Space.context";
import routes from "routes";
import { FileBundleSortEnum } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import createNumArray from "utils/arrar/createNumArray";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { useRoom } from "context/Room.context";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import useDebounce from "hooks/useDebounce";
import ToggleGridAndList from "@atomic/atoms/ToggleGridAndList/ToggleGridAndList.component";
import { useRouter } from "next/navigation";
import { TBlogView, TSingleBlog } from "./types";
import BlogModalView from "./partials/Modal";
import BlogView from "./partials/Blog";
const numberArray = createNumArray(6);

const BlogList = ({ view = "pageView" }: { view?: TBlogView }) => {
  const { id } = useSpace();
  const { slug: roomId } = useRoom();
  const router = useRouter();
  const navigation = useNavigation();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.NewFirst,
  );
  const [showGridView, setShowGridView] = useState(true);
  const [modal, setModal] = useState(false);
  const [modalContent, setModalContent] = useState<TSingleBlog | null>(null);

  const handleShowModal = (content: TSingleBlog) => {
    setModal(true);
    setModalContent(content);
  };

  const handleHideModal = () => {
    setModal(false);
    setModalContent(null);
  };

  const query = useDebounce(searchTerm, 500);
  const { data, loading } = useQuery(GET_SPACE_BLOGS, {
    variables: {
      input: {
        spaceId: id,
        roomSlug: roomId,
        filter: { searchTerm: query },
        sortBy,
      },
    },
  });

  const blogs = data?.getAllSpaceBlogs.blogs ?? [];
  return (
    <Fragment>
      <BlogModalView
        show={modal}
        handleHideModal={handleHideModal}
        content={modalContent}
      />
      <Actionbar
        hasSearch
        title="Blogs"
        searchboxProps={{
          value: searchTerm,
          onChange: (e) => setSearchTerm(e.target.value.trim()),
          onReset: () => setSearchTerm(""),
        }}
      >
        {view === "pageView" && (
          <Link
            className="mr-10"
            href={navigation.toSpace({
              page: routes.library.blogs,
              extension: ["blog/create"],
            })}
          >
            <IconButton icon={faPlus} variant="outline" />
          </Link>
        )}
      </Actionbar>

      <div className={styles.wrapper}>
        <div className={styles.actions}>
          <span>{blogs?.length || 0} Results</span>
          <ToggleGridAndList
            showGridView={showGridView}
            setShowGridView={setShowGridView}
          />
          <SortBy onChange={(sortBy) => setSortBy(sortBy)} sortBy={sortBy} />
        </div>

        <div
          className={
            styles[
              showGridView ? "blogGridViewContainer" : "blogListViewContainer"
            ]
          }
        >
          {loading ? (
            <BlogListSkeleton />
          ) : (
            blogs?.map((blog) => (
              <BlogView
                key={blog?._id}
                {...blog}
                view={view}
                handleShowModal={handleShowModal}
                blogView={
                  showGridView
                    ? "blogGridViewContainer"
                    : "blogListViewContainer"
                }
              />
            ))
          )}
        </div>
      </div>
    </Fragment>
  );
};

const BlogListSkeleton = () =>
  numberArray.map((num) => <BlogView.Skeleton key={num} />);

export default BlogList;
