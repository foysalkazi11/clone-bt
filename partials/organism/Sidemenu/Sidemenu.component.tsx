import { useMutation, useQuery } from "@apollo/client";
import {
  faAt,
  faCameraWeb,
  faCircleUser,
  faDoorClosed,
  faFolderOpen,
  faFolders,
  faLayerGroup,
  faMessageDots,
  faMessagePen,
  faRocket,
  faThumbTack,
} from "@fortawesome/pro-light-svg-icons";
import { faCircleArrowDown, faCircleArrowUp, faPlus } from "@fortawesome/pro-solid-svg-icons";
import Publish from "utils/publish";
import Link from "next/link";
import React, { Fragment, useMemo, useState } from "react";

import styles from "./Sidemenu.module.scss";
import Modal from "@atomic/molecules/Modal/Modal.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { GET_ARCHIVES, CREATE_ARCHIVE } from "@graphql/archive.graphql";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { useParams, usePathname } from "next/navigation";
import { useSpace } from "hooks/useSpace";

type TMenuType = "library" | "settings";
type TMenuLinks = typeof LIBRARY_MENU;

interface MenuProps {
  isGlobal?: boolean;
}
const Sidemenu: React.FC<MenuProps> = (props) => {
  const { isGlobal = false } = props;
  const { id: spaceId } = useSpace();
  const pathname = usePathname();
  const activeMenu = pathname?.split(`${spaceId}/`)[1]?.replace("/", "") || "";

  const { data } = useQuery(GET_ARCHIVES, { variables: { spaceId }, skip: isGlobal });

  const [open, setOpen] = useState<TMenuType>("library");
  const [modal, setModal] = useState(false);

  const isLibrary = open === "library";
  const links = useMemo(() => {
    if (isGlobal) {
      return isLibrary ? GLOBAL_LIBRARY_MENU : SETTINGS_MENU;
    } else {
      return isLibrary ? LIBRARY_MENU : SETTINGS_MENU;
    }
  }, [isGlobal, isLibrary]);

  return (
    <Fragment>
      <ArchiveModal show={modal} spaceId={spaceId} />
      <div className={styles.menu}>
        <div className={styles.menu__header}>
          <h3>
            <Icon icon={faCircleArrowDown} size={20} color="#fd5109" /> {isLibrary ? "Library" : "Settings"}
          </h3>
          <IconButton icon={faPlus} variant="white" size={30} onClick={() => setModal(true)} />
        </div>
        <div className={styles.menu__list}>
          {!isGlobal &&
            isLibrary &&
            data?.getAllSpaceArchives?.map((archive) => (
              <Link
                key={archive._id}
                href={`/spaces/${spaceId}/archives/${archive._id}`}
                className={`${styles.menu__item} ${archive._id === activeMenu ? styles["menu__item--active"] : ""} `}
              >
                <div className={styles.menu__link}>
                  <Icon icon={faFolders} size={20} color="#fd5109" />
                  {archive.archiveName}
                </div>
              </Link>
            ))}
          {links.map((menu) => {
            return (
              <Link
                key={menu.link}
                href={`/${spaceId}/${menu.link}`}
                className={`${styles.menu__item} ${menu.link === activeMenu ? styles["menu__item--active"] : ""} `}
              >
                <div className={styles.menu__link}>
                  <Icon icon={menu.font} size={20} color="#fd5109" />
                  {menu.title}
                </div>
                <span className={styles.menu__notification}>2</span>
              </Link>
            );
          })}
        </div>
        <div className={styles.menu__footer}>
          <h3 onClick={() => setOpen(isLibrary ? "settings" : "library")}>
            <Icon icon={faCircleArrowUp} size={20} color="#fd5109" /> {isLibrary ? "Settings" : "Library"}
          </h3>
        </div>
      </div>
    </Fragment>
  );
};

interface ArchiveModalProps {
  show?: boolean;
  spaceId: string;
}
const ArchiveModal = (props: ArchiveModalProps) => {
  const { show, spaceId } = props;
  const [name, setName] = useState("");
  const [posts, setPosts] = useState<string[]>([]);

  const { data } = useQuery(GET_SPACE_BLOGS, { variables: { spaceId } });

  const [createArchive, createState] = useMutation(CREATE_ARCHIVE);

  const onPostSelect = (id: string) => {
    if (posts.includes(id)) {
      const newPosts = posts.filter((postId) => postId !== id);
      setPosts(newPosts);
    } else {
      setPosts([...posts, id]);
    }
  };

  const onCreate = async () => {
    await Publish({
      mutate: createArchive,
      state: createState,
      variables: {
        data: { spaceId, archiveName: name, spaceBlogs: posts },
      },
      success: "Created Archive",
      onSuccess: () => {},
    });
  };

  return (
    <Modal close={false} show={show}>
      <div className={styles.archive}>
        <Textfield label="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <div className={styles.archive__posts}>
          <label>Posts</label>
          {data?.getAllSpaceBlogs.map((blog) => (
            <div key={blog._id} className={styles.archive__post}>
              <Checkbox onChange={() => onPostSelect(blog._id)} />
              <span>{blog.title}</span>
            </div>
          ))}
        </div>
        <button className={styles.archive__btn} onClick={onCreate}>
          Create
        </button>
      </div>
    </Modal>
  );
};

const LIBRARY_MENU = [
  { link: "meetups", title: "Meetups", font: faCameraWeb },
  { link: "participants", title: "Participants", font: faCircleUser },
  { link: "rooms", title: "Rooms", font: faDoorClosed },
  { link: "saved", title: "Saved Items", font: faThumbTack },
  { link: "mentions", title: "Mentions", font: faAt },
  { link: "messages", title: "Direct Messages", font: faMessageDots },
  { link: "apps", title: "Apps", font: faRocket },
  { link: "content", title: "Content", font: faLayerGroup },
  { link: "blogs", title: "Blogs", font: faMessagePen },
];

const SETTINGS_MENU = [
  { link: "settings/access", title: "Space Access", font: faFolderOpen },
  { link: "streams", title: "Streams", font: faFolderOpen },
  { link: "meetups", title: "Meetups", font: faCameraWeb },
  { link: "rooms", title: "Rooms", font: faCircleUser },
  { link: "events", title: "Events", font: faCircleUser },
];

const GLOBAL_LIBRARY_MENU = [
  { link: "meetups", title: "Meetups", font: faCameraWeb },
  { link: "participants", title: "Participants", font: faCircleUser },
  { link: "saved", title: "Saved Items", font: faThumbTack },
  { link: "mentions", title: "Mentions", font: faAt },
  { link: "messages", title: "Direct Messages", font: faMessageDots },
  { link: "apps", title: "Apps", font: faRocket },
  { link: "content", title: "Content", font: faLayerGroup },
];

export default Sidemenu;
