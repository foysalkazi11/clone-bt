"use client";

import { useQuery, useMutation } from "@apollo/client";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { CREATE_ARCHIVE } from "@graphql/archive.graphql";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import React, { Fragment, useState } from "react";
import Publish from "utils/publish";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";

import styles from "../Sidemenu.module.scss";
import {
  FormProvider,
  SubmitHandler,
  useFieldArray,
  useForm,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSpace } from "context/Space.context";

interface ArchiveFormProps extends ModalProps {
  show?: boolean;
  spaceId: string;
}

const archiveSchema = z.object({
  name: z.string(),
});
type TArchive = z.infer<typeof archiveSchema>;
const archiveDefault: TArchive = {
  name: "",
};

const ArchiveForm = (props: ArchiveFormProps) => {
  const { spaceId, ...modalProps } = props;

  const methods = useForm<TArchive>({
    resolver: zodResolver(archiveSchema),
    defaultValues: archiveDefault,
  });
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

  const onCreate: SubmitHandler<TArchive> = async (data) => {
    await Publish({
      mutate: createArchive,
      state: createState,
      variables: {
        data: { archiveName: data.name, spaceBlogs: posts, spaceSlug: spaceId },
      },
      success: "Created Archive",
      onSuccess: () => {},
    });
  };

  return (
    <Modal close={false} {...modalProps}>
      <div className={styles.archive}>
        <FormProvider {...methods}>
          <Textfield label="Name" name="name" />
          <div className={styles.archive__posts}>
            <label>Posts</label>
            {data?.getAllSpaceBlogs.map((blog) => (
              <div key={blog._id} className={styles.archive__post}>
                <Checkbox onChange={() => onPostSelect(blog._id)} />
                <span>{blog.title}</span>
              </div>
            ))}
          </div>
          <button
            className={styles.archive__btn}
            onClick={methods.handleSubmit(onCreate)}
          >
            Create
          </button>
        </FormProvider>
      </div>
    </Modal>
  );
};

const AddToArchive = () => {
  const { id } = useSpace();
  const [modal, setModal] = useState(false);

  return (
    <Fragment>
      <ArchiveForm
        spaceId={id}
        show={modal}
        hideModal={() => setModal(false)}
      />
      <IconButton
        icon={faPlus}
        variant="outline"
        onClick={() => setModal(true)}
      />
    </Fragment>
  );
};

export default AddToArchive;
