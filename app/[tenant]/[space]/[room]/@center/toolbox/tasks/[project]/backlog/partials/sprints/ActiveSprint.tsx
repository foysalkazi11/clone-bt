import { useMutation } from "@apollo/client";
import Combobox from "@atomic/atoms/Forms/combobox/Combobox.component";
import DateTimePicker from "@atomic/atoms/Forms/datepicker/DateTimePicker.component";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { faTimes } from "@fortawesome/pro-solid-svg-icons";
import { CREATE_SPRINT, EDIT_SPRINT } from "@graphql/tasks.graphql";
import { zodResolver } from "@hookform/resolvers/zod";
import { addDays } from "date-fns";
import {
  useForm,
  FormProvider,
  useController,
  useFormContext,
} from "react-hook-form";
import {
  activateQueueSchema,
  queueDefault,
  DURATION_OPTIONS,
  TActivateQueue,
} from "../../types";
import { useMemo } from "react";

interface ActivateSprintProps extends ModalProps {
  sprintId: string;
  sprintName: string;
}
const ActivateSprint = (props: ActivateSprintProps) => {
  const { sprintId, sprintName, ...modalProps } = props;
  const [editSprint] = useMutation(EDIT_SPRINT, {
    update(cache, { data }) {
      if (!data?.editASprint) return;
      cache.modify({
        id: cache.identify({
          __typename: "Sprint",
          _id: sprintId,
        }),
        fields: {
          isActive: () => data.editASprint.isActive,
          startDate: () => data.editASprint.startDate,
          endDate: () => data.editASprint.endDate,
          duration: () => data.editASprint.duration,
          sprintGoal: () => data.editASprint.sprintGoal,
          endTime: () => data.editASprint.endTime,
          startTime: () => data.editASprint.startTime,
        },
      });
    },
  });
  const hookForms = useForm({
    resolver: zodResolver(activateQueueSchema),
    defaultValues: queueDefault,
  });

  console.log(hookForms.formState);

  const onStartSprint = async (data: TActivateQueue) => {
    await editSprint({
      variables: {
        input: {
          createEditSprint: {
            isActive: true,
            startDate: data.startDate.toISOString(),
            endDate: data.endDate.toISOString(),
            duration: data.duration,
            sprintGoal: data.sprintGoal,
          },
          editId: sprintId,
        },
      },
    });
    hookForms.reset(queueDefault);
    modalProps.hideModal!();
  };
  return (
    <Modal {...modalProps} width={640} className="p-8">
      <header className="flex justify-between items-center mb-6">
        <h2 className="text-xl">Start Sprint</h2>
        <IconButton
          variant="outline"
          icon={faTimes}
          onClick={modalProps.hideModal}
        />
      </header>
      <FormProvider {...hookForms}>
        <Textfield label="Sprint Name" className="mb-4" value={sprintName} />
        <DateFields />
        <Textarea name="sprintGoal" label="Sprint Goal" className="mb-4" />
        <footer className="text-center">
          <button
            onClick={modalProps.hideModal}
            className="w-24 bg-transparent text-black p-2 mr-2 rounded-md hover:border hover:border-primary"
          >
            Cancel
          </button>
          <button
            className="w-24 bg-primary text-white p-2 mr-2 rounded-md"
            onClick={hookForms.handleSubmit(onStartSprint)}
          >
            Start
          </button>
        </footer>
      </FormProvider>
    </Modal>
  );
};

export default ActivateSprint;

const DateFields = () => {
  const { getValues, setValue, watch, formState } =
    useFormContext<TActivateQueue>();
  const duration = watch("duration");
  const startDate = getValues("startDate");

  const endDate = useMemo(() => {
    if (duration === "custom") return getValues("endDate");
    const noOfWeeeks = parseInt(duration);
    const end = addDays(startDate, noOfWeeeks * 7);
    setValue("endDate", end);
    return end;
  }, [duration, getValues, setValue, startDate]);

  return (
    <div className="columns-3 mb-4">
      <Dropdown name="duration" label="Duration" options={DURATION_OPTIONS} />
      <DateTimePicker
        label="Start Date"
        value={startDate}
        onChange={(date) => setValue("startDate", date!)}
      />
      <DateTimePicker
        label="End Date"
        disabled={duration !== "custom"}
        value={endDate}
        onChange={(date) => setValue("endDate", date!)}
      />
    </div>
  );
};
