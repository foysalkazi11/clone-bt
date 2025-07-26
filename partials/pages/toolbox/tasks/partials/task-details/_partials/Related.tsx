import {
  CREATE_RELATED_TASK,
  GET_ALL_RELATED_ENTITIES,
} from "@graphql/tasks.graphql";
import {
  CreateTaskRelationshipInput,
  RelatedTaskFragment,
  TaskFragment,
  TaskRelationshipEnum,
  TaskTypeEnum,
} from "@type/graphql";
import React, { useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { useSearchParams } from "next/navigation";
import styles from "@atomic/molecules/Table/Table.module.scss";
import { faPlus, faPlusCircle } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import TaskSearchDropdown, { EntityType } from "./TaskSearchDropdown";
import { cn } from "utils/classname";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TASK_TYPES } from "@atomic/pages/toolbox/tasks/data/dictionaries";
import Icon from "@atomic/atoms/Icon/Icon.component";

const createRelatedTaskSchema = z.object({
  relationship: z.nativeEnum(TaskRelationshipEnum),
  relatedEntitySourceId: z.string(),
  relatedEntityTaskType: z.nativeEnum(TaskTypeEnum),
});

type CreateRelatedTask = z.infer<typeof createRelatedTaskSchema>;

interface RelatedProps {
  ticketId: string;
  taskType: TaskTypeEnum;
}
const Related = (props: RelatedProps) => {
  const { ticketId, taskType } = props;
  const { data } = useQuery(GET_ALL_RELATED_ENTITIES, {
    variables: {
      sourceId: ticketId!,
    },
    skip: !ticketId,
  });
  const [addRelatedWorkItem] = useMutation(CREATE_RELATED_TASK, {
    update: (cache, { data }) => {
      if (!data?.createNewTaskRelation) return;
      cache.modify({
        fields: {
          getAllRelatedEntities: (existing) => [...data.createNewTaskRelation],
        },
      });
    },
  });
  console.log(data);
  const methods = useForm<CreateRelatedTask>({
    resolver: zodResolver(createRelatedTaskSchema),
  });
  const { handleSubmit, setValue } = methods;
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<EntityType | null>(null);

  const relatedEntities = data?.getAllRelatedEntities || [];
  const handleAddRelatedWorkItem = async (value: CreateRelatedTask) => {
    try {
      await addRelatedWorkItem({
        variables: {
          input: {
            relationship: value.relationship,
            relatedEntitySourceId: value.relatedEntitySourceId,
            relatedEntityTaskType: value.relatedEntityTaskType,
            sourceId: ticketId,
            taskType: taskType,
          },
        },
      });
      setIsAddFormOpen(false);
      setSelectedTask(null);
      setValue("relatedEntitySourceId", "");
      setValue("relatedEntityTaskType", TaskTypeEnum.Task);
    } catch (error) {
      console.error("Error adding related work item:", error);
    }
  };

  return (
    <div>
      <header className="flex items-center justify-between py-2">
        <h3 className="flex items-center justify-between text-lg font-bold">
          Related Work Items
        </h3>
        <IconButton
          icon={faPlus}
          variant="outline"
          onClick={() => setIsAddFormOpen(true)}
        />
      </header>
      <table
        className={cn(
          styles.table,
          "border border-[var(--border)] rounded-[3px]",
        )}
      >
        <thead>
          <tr>
            <th>Type</th>
            <th>Title</th>
            <th>Related</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {relatedEntities.map((entity: RelatedTaskFragment, index: number) => (
            <tr key={entity._id || index}>
              <td>
                <span className="flex items-center">
                  <Icon
                    icon={TASK_TYPES[entity.taskType].icon}
                    color={TASK_TYPES[entity.taskType].color}
                    className="mr-2"
                    size={16}
                  />
                  {entity.storyId}
                </span>
              </td>
              <td>{entity.title}</td>
              <td>{entity.relation.toLowerCase()}</td>
              <td>{entity.status || "N/A"}</td>
            </tr>
          ))}
          {isAddFormOpen && (
            <tr className="!hover:bg-transparent">
              <td colSpan={4}>
                <FormProvider {...methods}>
                  <form
                    className="p-1 space-y-4"
                    onSubmit={handleSubmit(handleAddRelatedWorkItem)}
                  >
                    <div className="flex gap-2 items-center">
                      <Dropdown
                        name="relationship"
                        options={[
                          {
                            id: "Blocks",
                            value: TaskRelationshipEnum.Blocking,
                          },
                          {
                            id: "Is Blocked By",
                            value: TaskRelationshipEnum.BlockedBy,
                          },
                          {
                            id: "Relates To",
                            value: TaskRelationshipEnum.RelatedTo,
                          },
                          { id: "Causes", value: TaskRelationshipEnum.Causes },
                          {
                            id: "Is Caused By",
                            value: TaskRelationshipEnum.CausedBy,
                          },
                          { id: "Epic", value: TaskRelationshipEnum.Epic },
                          { id: "Story", value: TaskRelationshipEnum.Story },
                          {
                            id: "Subtask",
                            value: TaskRelationshipEnum.Subtask,
                          },
                          { id: "Task", value: TaskRelationshipEnum.Task },
                        ]}
                        placeholder="Relations?"
                        className="w-1/3"
                      />
                      <TaskSearchDropdown
                        className="w-2/3"
                        placeholder="Search item by ID or title..."
                        onTaskSelect={(value) => {
                          if (!value) {
                            setSelectedTask(null);
                            setValue("relatedEntitySourceId", "");
                            setValue(
                              "relatedEntityTaskType",
                              TaskTypeEnum.Task,
                            );
                          } else {
                            setValue("relatedEntitySourceId", value._id);
                            setValue("relatedEntityTaskType", value.taskType);
                            setSelectedTask(value);
                          }
                        }}
                        selectedTask={selectedTask}
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddFormOpen(false);
                          setSelectedTask(null);
                          setValue("relatedEntitySourceId", "");
                          setValue("relatedEntityTaskType", TaskTypeEnum.Task);
                        }}
                        className="px-4 py-2 text-sm border border-[var(--border)] rounded-md hover:bg-gray-50 transition-colors duration-150"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSubmit(handleAddRelatedWorkItem)}
                        disabled={!isAddFormOpen}
                        className="px-4 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                      >
                        Add Relation
                      </button>
                    </div>
                  </form>
                </FormProvider>
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {!isAddFormOpen && relatedEntities.length === 0 && (
        <div className="text-center py-20 text-[var(--foreground-light)] ">
          No related entities found
        </div>
      )}
    </div>
  );
};

export default Related;
