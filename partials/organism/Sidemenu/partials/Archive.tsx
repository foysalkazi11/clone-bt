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
import { faPlus, faTimes } from "@fortawesome/pro-regular-svg-icons";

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
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";

interface ArchiveFormProps extends ModalProps {
  show?: boolean;
  spaceId: string;
}

const archiveSchema = z.object({
  name: z.string(),
  description: z.string(),
});
type TArchive = z.infer<typeof archiveSchema>;
const archiveDefault: TArchive = {
  name: "",
  description: "",
};

const ArchiveForm = (props: ArchiveFormProps) => {
  const { spaceId, hideModal, ...modalProps } = props;

  const methods = useForm<TArchive>({
    resolver: zodResolver(archiveSchema),
    defaultValues: archiveDefault,
  });

  const [createArchive, createState] = useMutation(CREATE_ARCHIVE, {
    update: (cache, { data }) => {
      cache.modify({
        fields: {
          getAllSpaceArchives(existing = []) {
            return [...existing, data?.createNewSpaceArchive];
          },
        },
      });
    },
  });

  const onCreate: SubmitHandler<TArchive> = async (data) => {
    await Publish({
      mutate: createArchive,
      state: createState,
      variables: {
        data: {
          spaceSlug: spaceId,
          archiveName: data.name,
          description: data.description,
        },
      },
      success: "Created Archive",
      onSuccess: () => {
        hideModal!();
      },
    });
  };

  return (
    <Modal width={"60rem"} close={false} {...modalProps}>
      <div className={styles.archive}>
        <IconButton
          size={24}
          iconSize={16}
          variant="fade"
          className={styles.archive__close}
          icon={faTimes}
          onClick={hideModal}
        />
        <h3 className={styles.archive__title}>Create Shelf</h3>
        <FormProvider {...methods}>
          <Textfield label="Name" name="name" className="mb-20" />
          <Textarea label="Description" name="description" />
          <button
            className={styles.archive__btn}
            onClick={methods.handleSubmit(onCreate)}
          >
            Save Shelf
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
