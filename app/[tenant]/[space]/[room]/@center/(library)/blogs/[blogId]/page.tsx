"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import BlogDetails from "@atomic/pages/blog/details/page";
import {
  faEllipsisV,
  faMessagePen,
  faPen,
} from "@fortawesome/pro-regular-svg-icons";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import { Fragment } from "react";
import routes from "routes";
interface BlogDetailsProps {
  params: Params & {
    blogId: string;
  };
}
const BlogDetailsPage = (props: BlogDetailsProps) => {
  const { blogId } = props.params;
  const navigate = useNavigation();
  const router = useRouter();
  return (
    <Fragment>
      <AdminHeader
        middleText="Blog"
        onClose={() => {
          router.push(
            navigate.toSpace({
              page: routes.library.blogs,
              keepContext: true,
            }),
          );
        }}
        middleIcon={faMessagePen}
        rightSide={
          <Menu
            items={[
              {
                title: "Edit",
                icon: faPen,
                url: navigate.toSpace({
                  page: routes.library.blogs,
                  extension: [blogId, "edit"],
                }),
              },
              // { title: "Delete", icon: faTrash, handler: onDeleteBlog },
              // {
              //   title: "Unpublish",
              //   icon: faEyeSlash,
              //   handler: onUnpublishBlog,
              // },
            ]}
          >
            <IconButton icon={faEllipsisV} size={30} iconSize={20} />
          </Menu>
        }
      />
      <BlogDetails params={props.params} />
    </Fragment>
  );
};

export default BlogDetailsPage;
