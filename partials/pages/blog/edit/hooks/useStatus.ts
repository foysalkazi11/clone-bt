import { Editor } from "@tiptap/react";
import { IState, TBlog } from "../types";
import React, { useMemo } from "react";
import { useFormContext, UseFormReturn } from "react-hook-form";

const useStatus = (hookForm: UseFormReturn<TBlog>, editor: Editor | null) => {
  const isFilled = useMemo(() => {
    const requiredFields = ["title", "description"] as const;
    return requiredFields.every(
      (field) => hookForm.formState.dirtyFields[field],
    );
  }, [hookForm.formState]);

  const state = useMemo<IState>(() => {
    // None of the contents were modified
    if (!isFilled)
      return {
        status: "",
        action: {
          disabled: true,
          label: "Publish",
        },
      };

    // All fields were modified but not drafted yet
    if (isFilled) {
      return {
        status: "Draft",
        action: {
          disabled: false,
          label: "Publish",
        },
      };
    }

    // // Contents were modified and saved
    // if (hookForm.formState.isValid && isDraft)
    //   return {
    //     status: "Draft",
    //     action: {
    //       disabled: false,
    //       label: "Publish",
    //     },
    //   };

    // // Contents were modified but not saved
    // if (isDraft)
    //   return {
    //     status: "Draft",
    //     action: {
    //       disabled: false,
    //       label: "Publish",
    //     },
    //   };

    // Default behaviour
    return {
      status: "",
      action: {
        disabled: true,
        label: "Publish",
      },
    };
  }, [isFilled]);

  return state;
};

export default useStatus;
