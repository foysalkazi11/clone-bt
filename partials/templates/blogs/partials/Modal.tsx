import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import BlogDetails from "@atomic/pages/blog/details/page";
import { faTimes } from "@fortawesome/pro-solid-svg-icons";
import { useParams } from "next/navigation";
import { TSingleBlog } from "../types";

import styles from "../BlogList.module.scss";

const BlogModalView = ({
  handleHideModal,
  show,
  content,
}: {
  show: boolean;
  handleHideModal?: () => void;
  content: TSingleBlog | null;
}) => {
  const params = useParams() as {
    tenant: string;
    spaceType: string;
    space: string;
    room?: string;
    meetup?: string;
  };

  return (
    <Modal className={styles.viewer} show={show} hideModal={handleHideModal}>
      <header className={styles.viewer__header}>
        <IconButton
          icon={faTimes}
          variant="outline"
          onClick={handleHideModal}
          className="mr-10"
        />
      </header>
      <BlogDetails
        /* @ts-ignore */
        params={{ ...params, blogId: (content?.slug as string) || "" }}
      />
    </Modal>
  );
};

export default BlogModalView;
