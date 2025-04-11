"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { STORY_TYPE } from "@atomic/pages/toolbox/tasks/data/Story";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { Fragment } from "react";

const StoryFormOptions = () => {
  const pathname = usePathname();
  return (
    <Fragment>
      <Actionbar goBack title="Create Story" />
      <section className="p-6">
        <p className="mb-6 text-fg-dark text-lg">
          What type of story would you like to create?
        </p>
        <ul>
          {Object.entries(STORY_TYPE).map(([key, value]) => (
            <li key={key} className="border border-bg-dark rounded-lg p-4 mb-4">
              <Link href={`${pathname}/${value.slug}?mode=create`}>
                <h3 className="flex items-center gap-2 text-xl justify-center text-fg-dark mb-3">
                  <Icon icon={value.icon} color={value.color} size={30} />
                  {value.label}
                </h3>
                <p className="text-sm text-fg-light">{value.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Fragment>
  );
};

export default StoryFormOptions;
