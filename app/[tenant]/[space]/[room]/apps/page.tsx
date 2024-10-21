"use client";
import { useSpace } from "context/Space.context";
import React, { Fragment, useCallback, useEffect, useState } from "react";
import styles from "./page.module.scss";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import APPS, { IApp } from "data/apps";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import { FileBundleSortEnum } from "@type/graphql";
import { useUser } from "context/Auth.context";
import axios from "library/axios";
import { useTenant } from "context/Tenant.context";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { useRouter } from "next/navigation";
import Link from "next/link";
import cookie from "js-cookie";

const AppsPage = ({ params }: { params: Params }) => {
  const router = useRouter();
  const navigation = useNavigation();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );

  const { token } = useUser();
  const { slug: tenant } = useTenant();

  const onOpenDrive = async () => {
    const response = await axios.get("/drive/auth/url", {
      headers: {
        Authorization: token,
        Tenant: tenant,
      },
    });
    const url = response.data.authUrl;

    if (typeof window !== "undefined") {
      const width = 600;
      const height = 800;

      // Calculate the position for centering the popup
      const left = (screen.width - width) / 2;
      const top = (screen.height - height) / 2;

      // Construct the window features string
      const features = `width=${width},height=${height},top=${top},left=${left}`;

      const title = "Google Drive";
      const popupWindow = window.open(url, title, features);

      if (popupWindow) {
        window.addEventListener("message", handlePopupMessage);
        popupWindow.onload = function () {
          // Access the document of the new window
          let body = popupWindow.document.body;

          // Get the size of the content
          let contentWidth = body.scrollWidth;
          let contentHeight = body.scrollHeight;

          // Resize the window based on content size
          popupWindow.resizeTo(contentWidth, contentHeight);
        };
      }
    }
  };

  const handlePopupMessage = useCallback(
    (event: MessageEvent) => {
      const expectedOrigin = window.location.origin;
      if (event.origin === expectedOrigin) {
        const { type, success, data, error } = event.data as FrameMessage;
        if (!success) return console.log(error.message);
        if (type === "Google_Drive") {
          localStorage.setItem("drive_token", data.token);
          router.push(
            navigation.toSpace({
              page: routes.library.apps,
              extension: ["google-drive"],
            }),
          );
        } else if (type === "Notion") {
          // localStorage.setItem("notion_token", data.token);
          cookie.set("notion_token", data.token, { sameSite: "strict" });

          router.push(
            navigation.toSpace({
              page: routes.library.apps,
              extension: ["notion"],
            }),
          );
        }
      } else {
        console.error("Origin mismatch: Ignoring message");
      }
    },
    [navigation, router],
  );

  useEffect(() => {
    return () => {
      window.removeEventListener("message", handlePopupMessage);
    };
  }, [handlePopupMessage]);

  const onOpenNotion = () => {
    if (typeof window !== "undefined") {
      const width = 600;
      const height = 710;
      const left = (window.innerWidth - width) / 2;
      const top = (window.innerHeight - height) / 2;
      const popupWindow = window.open(
        "https://api.notion.com/v1/oauth/authorize?client_id=115d872b-594c-8071-aebf-0037f1d352cb&response_type=code&owner=user&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fintegration%2Fnotion",
        "PopupWindow",
        `width=${width},height=${height},left=${left},top=${top}`,
      );

      if (popupWindow) {
        window.addEventListener("message", handlePopupMessage);
      }
    }
  };

  const onOpenApps = (app: IApp) => {
    if (app.name === "Notion") {
      onOpenNotion();
    } else if (app.name === "Google Drive") {
      onOpenDrive();
    }
  };

  return (
    <Fragment>
      <Actionbar hasSearch title="Apps">
        <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        />
        <Link
          href={navigation.toSpace({
            page: routes.library.apps,
            extension: ["manage-apps"],
          })}
        >
          <IconButton icon={faPlus} />
        </Link>
      </Actionbar>
      <section className={styles.container}>
        <header className={styles.actions}>
          <span>3 Active Apps</span>
          <SortBy sortBy={sortBy} onChange={setSortBy} />
        </header>
        <div className={styles.apps}>
          {APPS.map((app) => (
            <button
              key={app.name}
              className={styles.apps__item}
              onClick={() => onOpenApps(app)}
            >
              <div className={styles.apps__image}>
                <img src={app.image} alt={app.name} />
              </div>
              <p>{app.name}</p>
            </button>
          ))}
        </div>
      </section>
    </Fragment>
  );
};

export default AppsPage;
