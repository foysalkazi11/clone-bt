import React from "react";
import TaskTypeSelect from "../TaskTypeSelect";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { IssueEnum } from "@type/graphql";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@apollo/client";
import { CREATE_TASK } from "@graphql/tasks.graphql";

const ticketSchema = z.object({
  type: z.nativeEnum(IssueEnum),
  name: z.string().nonempty(),
});
type TTicket = z.infer<typeof ticketSchema>;
const defaultTicket: TTicket = {
  name: "",
  type: IssueEnum.Story,
};
const AddTicket = ({ sprintId }: { sprintId: string }) => {
  const { watch, setValue, register, handleSubmit } = useForm({
    resolver: zodResolver(ticketSchema),
    defaultValues: defaultTicket,
  });
  const [addTicket] = useMutation(CREATE_TASK);
  const onSubmit = (data: TTicket) => {
    addTicket({
      variables: {
        input: {
          sprintId,
          name: data.name,
          type: data.type,
        },
      },
    });
    console.log(data);
  };
  return (
    <li
      className="border-2 border-blue-400 bg-white "
      // onBlur={onHideForm}
    >
      <form
        className="flex items-center pl-7"
        onSubmit={handleSubmit(onSubmit)}
      >
        <TaskTypeSelect
          type={watch("type")}
          onTypeChange={(task) => setValue("type", task)}
        />
        <input
          autoFocus
          type="text"
          placeholder="Add Task"
          className="w-full h-full p-2 text-base focus:outline-none"
          {...register("name")}
        />
      </form>
    </li>
  );
};

export default AddTicket;
