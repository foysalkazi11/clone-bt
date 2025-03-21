"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faEllipsisV,
  faLayerGroup,
  faHardDrive,
  faLineColumns,
  faSquareKanban,
  faSearch,
  faSliders,
  faTasks,
  faTimes,
} from "@fortawesome/pro-regular-svg-icons";
import {
  faLayerGroup as faLayerGroupSolid,
  faHardDrive as faHardDriveSolid,
  faLineColumns as faLineColumnsSolid,
  faSquareKanban as faMessagesSolid,
} from "@fortawesome/pro-solid-svg-icons";
import useNavigation from "hooks/useNavigation";
import React, { Fragment, useState } from "react";

import styles from "./template.module.scss";
import routes from "routes";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import MenuItems from "@atomic/organism/submenu/partials/MenuItems.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { FormProvider, useForm } from "react-hook-form";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const Layout = ({ children }: React.PropsWithChildren) => {
  const params = useParams<{ project: string }>();
  const navigate = useNavigation();
  const pathname = usePathname();
  const type = "SAVED_ITEMS";
  const [open, setOpen] = useState(false);
  return (
    <Fragment>
      <AddQueue
        show={open}
        hideModal={() => {
          setOpen(false);
        }}
      />
      <Actionbar
        title="Tasks"
        titlePrefix={<Icon icon={faTasks} className="mr-2" />}
        titleSuffix={
          <div className="flex items-center ml-4">
            <button className="text-sm bg-gray-100 px-2 py-1 rounded-xl ml-1">
              Bigtopa Dev
            </button>
            <button className="text-sm bg-gray-100 px-2 py-1 rounded-xl ml-1">
              Final Alpha Launch 5
            </button>
          </div>
        }
      >
        <IconButton
          variant="outline"
          icon={faSliders}
          className="mr-2"
          onClick={() => {
            console.log("Close");
          }}
        />
        <IconButton
          variant="outline"
          icon={faSearch}
          className="mr-2"
          onClick={() => {
            console.log("Close");
          }}
        />
        <Menu
          items={[
            {
              title: "Add Queue",
              handler() {
                setOpen(true);
              },
            },
          ]}
        >
          <IconButton
            variant="outline"
            icon={faEllipsisV}
            className="mr-2"
            onClick={() => {
              console.log("Close");
            }}
          />
        </Menu>
      </Actionbar>
      <div className="flex justify-center shadow-md sticky top-0 z-10">
        <menu className="flex gap-4 lg:gap-6 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {CATEGORIES.map((category) => {
            const isActive = pathname.includes(category.path);
            return (
              <Link
                key={category.title}
                href={navigate.toSpace({
                  keepContext: true,
                  page: routes.library.tasks,
                  extension: [params.project, category.path],
                })}
                className={`flex items-center justify-center p-2 sm:p-2 ${isActive && styles.button__active} ${styles.button}`}
              >
                <Icon
                  icon={isActive ? category.active : category.icon}
                  size={20}
                  className="mr-1"
                />
                <span className="text-14 font-medium text-nowrap">
                  {category.title}
                </span>
              </Link>
            );
          })}
        </menu>
      </div>
      {children}
    </Fragment>
  );
};

export default Layout;

const CATEGORIES = [
  {
    title: "Kanban",
    icon: faSquareKanban,
    active: faMessagesSolid,
    path: "kanban",
  },
  {
    title: "To Do List",
    icon: faLineColumns,
    active: faLineColumnsSolid,
    path: "issues",
  },
  {
    title: "Backlog",
    icon: faHardDrive,
    active: faHardDriveSolid,
    path: "backlog",
  },
  {
    title: "Reports",
    icon: faLayerGroup,
    active: faLayerGroupSolid,
    path: "reports",
  },
];

const queueSchema = z.object({
  name: z.string(),
  description: z.string(),
});
type TQueue = z.infer<typeof queueSchema>;
const queueDefault: TQueue = {
  name: "",
  description: "",
};

interface IAddQueue extends ModalProps {}
const AddQueue = (props: IAddQueue) => {
  const { ...modalProps } = props;
  const hookForms = useForm({
    resolver: zodResolver(queueSchema),
    defaultValues: queueDefault,
  });
  const onSubmit = (data: TQueue) => {};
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
          <button className="w-24 bg-transparent text-black p-2 mr-2 rounded-md">
            Cancel
          </button>
          <button className="w-24 bg-primary text-white p-2 mr-2 rounded-md">
            Save
          </button>
        </footer>
      </FormProvider>
    </Modal>
  );
};
