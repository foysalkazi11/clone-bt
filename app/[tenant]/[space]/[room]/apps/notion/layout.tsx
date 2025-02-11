"use client";
import { Fragment, useEffect, useState } from "react";
import usePages from "./hooks/usePages";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import useAccounts from "../[app]/hooks/useAccounts";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faGear } from "@fortawesome/pro-light-svg-icons";
import { NOTION } from "data/apps";
import Link from "next/link";
import routes from "routes";
import useNavigation from "hooks/useNavigation";
import { useRouter, useSearchParams } from "next/navigation";
import { addons } from "library/axios";
import { faCaretDown, faCaretRight } from "@fortawesome/pro-solid-svg-icons";

import styles from "./page.module.scss";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import ReactTree, { TreeNode } from "rc-tree";
import "rc-tree/assets/index.css";

import Icon from "@atomic/atoms/Icon/Icon.component";
import { faFileLines } from "@fortawesome/pro-regular-svg-icons";

interface IPages {
  id: string;
  icon: string;
  title: string;
  children: IPages[];
}

const NotionDefault = () => {
  const { token } = useUser();
  const { slug: tenant } = useTenant();

  const [workspace, setWorkspace] = useState("");
  const [pages, setPages] = useState<IPages[]>([]);
  const searchParams = useSearchParams();

  const [accounts] = useAccounts({
    slug: NOTION.id,
    onCompleted(accounts) {
      onChangeAccount(accounts[0].accountId);
    },
  });

  const router = useRouter();
  const navigation = useNavigation();

  const onChangeAccount = async (workspace: string) => {
    setWorkspace(workspace);

    const { data } = await addons.get("/notion/pages", {
      headers: {
        Authorization: token,
        Tenant: tenant,
        "x-service-account-id": workspace,
      },
    });
    const pages: IPages[] = data.data;
    if (pages.length === 0) return;

    setPages(pages);

    if (searchParams.get("page")) return;
    router.push(
      navigation.toSpace({
        page: routes.library.apps,
        extension: ["notion"],
        queryParams: { workspace, page: pages[0].id },
        keepContext: true,
      }),
    );
  };

  return (
    <Fragment>
      <Actionbar title={NOTION.name} image={NOTION.image}>
        <Link
          href={navigation.toSpace({
            page: routes.library.apps,
            extension: ["notion", "configure"],
          })}
        >
          <IconButton icon={faGear} variant="outline" />
        </Link>
      </Actionbar>
      <section className={styles.wrapper}>
        <Dropdown
          className="mb-30 mt-10"
          label="Select Workspace"
          value={workspace}
          options={accounts.map((user) => ({
            id: user.appName,
            value: user.accountId,
          }))}
          onChange={(e) => onChangeAccount(e.target.value)}
        />
        <hr />
        <ReactTree
          className={styles.notion__tree}
          autoExpandParent
          defaultExpandAll
          showIcon={false}
          selectable={false}
          showLine={false}
          switcherIcon={({ expanded, isLeaf }) =>
            isLeaf ? null : (
              <Icon icon={expanded ? faCaretDown : faCaretRight} size={18} />
            )
          }
        >
          {renderTreeNodes(pages, workspace)}
        </ReactTree>
      </section>
    </Fragment>
  );
};

export default NotionDefault;

// Recursive function to render TreeNodes at all levels
const renderTreeNodes = (data: any, workspace: string) =>
  data &&
  data?.map((item: any) => (
    <TreeNode
      key={item.id}
      className={styles.node}
      title={
        <Title
          id={item.id}
          icon={item.icon}
          name={item.title}
          workspace={workspace}
        />
      }
    >
      {item.children &&
        item.children.length > 0 &&
        renderTreeNodes(item.children, workspace)}
    </TreeNode>
  ));

const Title = ({
  id,
  name,
  icon,
  workspace,
}: {
  id: string;
  name: string;
  icon: string;
  workspace: string;
}) => {
  const navigation = useNavigation();
  const searchParams = useSearchParams();
  const isActive = searchParams.get("page") === id;
  return (
    <Link
      shallow
      href={navigation.toSpace({
        page: routes.library.apps,
        extension: ["notion"],
        queryParams: { workspace, page: id },
      })}
      className={`${styles.node__title} ${isActive ? styles.active : ""} `}
    >
      <Icon
        url={icon}
        icon={faFileLines}
        className={`${styles.node__icon}`}
        size={16}
      />
      {name}
    </Link>
  );
};
