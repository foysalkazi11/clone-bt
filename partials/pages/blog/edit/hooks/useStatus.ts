import { Editor } from "@tiptap/react";
import { IState, TBlog } from "../types";
import React, { useEffect, useMemo } from "react";
import { useFormContext, UseFormReturn } from "react-hook-form";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const DRAFT_SAVE_INTERVAL = 30 * 1000;

const useStatus = (
  hookForm: UseFormReturn<TBlog>,
  onSubmit: (data: TBlog, isDraft: boolean) => Promise<void>,
) => {
  const searchParams = useSearchParams();
  const isFilled = useMemo(() => {
    const requiredFields = ["title", "description", "body"] as const;
    return requiredFields.every(
      (field) => hookForm.formState.dirtyFields[field],
    );
  }, [hookForm.formState]);

  useEffect(() => {
    if (!isFilled) return;
    // setInterval(() => {
    //   onSubmit(hookForm.getValues(), {
    //     isDraft: true,
    //     draftBody: JSON.stringify(hookForm.getValues().body),
    //   });
    // }, DRAFT_SAVE_INTERVAL);
  }, [hookForm, isFilled, onSubmit]);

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
