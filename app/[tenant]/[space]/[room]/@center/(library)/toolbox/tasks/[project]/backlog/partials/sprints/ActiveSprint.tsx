import { useMutation } from "@apollo/client";
import Combobox from "@atomic/atoms/Forms/combobox/Combobox.component";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { faTimes } from "@fortawesome/pro-solid-svg-icons";
import { CREATE_SPRINT, EDIT_SPRINT } from "@graphql/tasks.graphql";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUser } from "context/Auth.context";
import { addDays } from "date-fns";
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
  sprintId: string;
}
const ActiveSprint = (props: IAddQueue) => {
  const { projectId, sprintId, ...modalProps } = props;
  const { id } = useUser();
  const [createSprint] = useMutation(CREATE_SPRINT);
  const [editSprint] = useMutation(EDIT_SPRINT);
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

  const onStartSprint = async () => {
    await editSprint({
      variables: {
        input: {
          createEditSprint: {
            isActive: true,
            startDate: new Date().toISOString(),
            endDate: addDays(new Date(), 7).toISOString(),
            duration: "1 Week",
          },
          editId: sprintId,
        },
      },
    });
  };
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
        <div className="columns-3 mb-4">
          <Dropdown options={[{ id: "1 Week", value: "1 Week" }]} />
        </div>
        <Textarea name="description" label="About Sprint" className="mb-4" />
        <footer className="text-center">
          <button
            onClick={modalProps.hideModal}
            className="w-24 bg-transparent text-black p-2 mr-2 rounded-md hover:border hover:border-primary"
          >
            Cancel
          </button>
          <button
            // onClick={hookForms.handleSubmit(onSubmit)}
            className="w-24 bg-primary text-white p-2 mr-2 rounded-md"
            onClick={onStartSprint}
          >
            Start
          </button>
        </footer>
      </FormProvider>
    </Modal>
  );
};

export default ActiveSprint;
