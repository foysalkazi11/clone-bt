import { useMutation } from "@apollo/client";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { faTimes } from "@fortawesome/pro-solid-svg-icons";
import { CREATE_SPRINT, GET_ALL_SPRINTS } from "@graphql/tasks.graphql";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUser } from "context/Auth.context";
import { useForm, FormProvider } from "react-hook-form";
import { z } from "zod";

const queueSchema = z.object({
  name: z.string(),
  description: z.string(),
});
type TQueue = z.infer<typeof queueSchema>;
const queueDefault: TQueue = {
  name: "",
  description: "",
};

interface IAddQueue extends ModalProps {
  projectId: string;
}
const AddQueue = (props: IAddQueue) => {
  const { projectId, ...modalProps } = props;
  const { id } = useUser();
  const [createSprint] = useMutation(CREATE_SPRINT, {
    update(cache, { data }) {
      cache.updateQuery(
        {
          query: GET_ALL_SPRINTS,
          variables: {
            input: {
              projectId,
              limit: 10,
              page: 1,
            },
          },
        },
        (sprints) => {
          if (!sprints) return;
          if (!data?.createNewSprint) return;
          const newSprint = data.createNewSprint;
          return {
            ...sprints,
            getAllSprintForAProject: {
              ...sprints.getAllSprintForAProject,
              sprints: [...sprints.getAllSprintForAProject.sprints, newSprint],
            },
          };
        },
      );
    },
  });
  const hookForms = useForm({
    resolver: zodResolver(queueSchema),
    defaultValues: queueDefault,
  });
  const onSubmit = async (data: TQueue) => {
    await createSprint({
      variables: {
        input: {
          name: data.name,
          description: data.description,
          projectId,
          createdBy: id,
        },
      },
    });
    modalProps.hideModal!();
  };
  console.log(hookForms.formState.errors);
  return (
    <Modal {...modalProps} width={600} className="p-8">
      <header className="flex justify-between items-center mb-6">
        <h2 className="text-xl">Add Queue</h2>
        <IconButton
          variant="outline"
          icon={faTimes}
          onClick={modalProps.hideModal}
        />
      </header>
      <FormProvider {...hookForms}>
        <Textfield name="name" label="Sprint Name" className="mb-4" />
        <Textarea name="description" label="About Sprint" className="mb-4" />
        <footer className="text-center">
          <button
            onClick={modalProps.hideModal}
            className="w-24 bg-transparent text-black p-2 mr-2 rounded-md hover:border hover:border-primary"
          >
            Cancel
          </button>
          <button
            onClick={hookForms.handleSubmit(onSubmit)}
            className="w-24 bg-primary text-white p-2 mr-2 rounded-md"
          >
            Save
          </button>
        </footer>
      </FormProvider>
    </Modal>
  );
};

export default AddQueue;
