import { useQuery, useMutation } from "@apollo/client";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { CREATE_ARCHIVE } from "@graphql/archive.graphql";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import React, { useState } from "react";
import Publish from "utils/publish";

import styles from "./ArchiveForm.module.scss";

interface ArchiveFormProps {
  show?: boolean;
  spaceId: string;
}
const ArchiveForm = (props: ArchiveFormProps) => {
  const { show, spaceId } = props;
  const [name, setName] = useState("");
  const [posts, setPosts] = useState<string[]>([]);

  const { data } = useQuery(GET_SPACE_BLOGS, { variables: { spaceId } });

  const [createArchive, createState] = useMutation(CREATE_ARCHIVE);

  const onPostSelect = (id: string) => {
    if (posts.includes(id)) {
      const newPosts = posts.filter((postId) => postId !== id);
      setPosts(newPosts);
    } else {
      setPosts([...posts, id]);
    }
  };

  const onCreate = async () => {
    await Publish({
      mutate: createArchive,
      state: createState,
      variables: {
        data: { spaceId, archiveName: name, spaceBlogs: posts },
      },
      success: "Created Archive",
      onSuccess: () => {},
    });
  };

  return (
    <Modal close={false} show={show}>
      <div className={styles.archive}>
        <Textfield label="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <div className={styles.archive__posts}>
          <label>Posts</label>
          {data?.getAllSpaceBlogs.map((blog) => (
            <div key={blog._id} className={styles.archive__post}>
              <Checkbox onChange={() => onPostSelect(blog._id)} />
              <span>{blog.title}</span>
            </div>
          ))}
        </div>
        <button className={styles.archive__btn} onClick={onCreate}>
          Create
        </button>
      </div>
    </Modal>
  );
};

export default ArchiveForm;
