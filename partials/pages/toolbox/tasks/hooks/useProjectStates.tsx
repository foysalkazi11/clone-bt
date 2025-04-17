import { useMutation, useQuery } from "@apollo/client";
import { EDIT_TASKS, GET_ALL_PROJECT_STATE } from "@graphql/tasks.graphql";
import { useParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";

const useProjectStates = (stateId: string) => {
  const params = useParams<{ project: string }>();
  const [projectState, setProjectState] = useState("");
  const { data } = useQuery(GET_ALL_PROJECT_STATE, {
    variables: {
      projectId: params.project,
    },
    skip: !params.project,
  });
  const [editTask] = useMutation(EDIT_TASKS);

  const states = data?.getAllProjectState || [];
  const setStates = useCallback(
    async (taskId: string, stateId: string) => {
      if (!taskId || !stateId) return;
      await editTask({
        variables: {
          input: {
            editId: taskId,
            createEditTask: {
              projectStateId: stateId,
            },
          },
        },
      });
    },
    [editTask],
  );

  useEffect(() => {
    setProjectState(stateId);
  }, [stateId]);
  return [projectState, states, setStates] as const;
};

export default useProjectStates;
