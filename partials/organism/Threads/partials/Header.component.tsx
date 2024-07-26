import React, { useMemo, useState } from "react";
import styles from "./Header.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import {
  faHome,
  faEllipsisV,
  faDoorOpen,
  faRightFromBracket,
  faArrowLeft,
  faUser,
  IconDefinition,
} from "@fortawesome/pro-light-svg-icons";
import { useSpace } from "context/Space.context";
import { SPACE_ICON } from "data/spaces";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { useRoom } from "context/Room.context";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import { MessageParams } from "../types";
import { SearchParams } from "../types/enums";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Suggestion from "@atomic/organism/Suggestion/Suggestion.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import useDebounce from "hooks/useDebounce";
import { useLazyQuery } from "@apollo/client";
import { SEARCH_MESSAGE } from "@graphql/message.graphql";
import { useIsMounted } from "hooks/interface/useIsMounted";
import { SearchMessageQuery } from "@type/graphql";
import { JSONContent, generateHTML } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import Mention from "@tiptap/extension-mention";
import getDateDistance from "utils/date/getDateDistance";
import { format, isToday } from "date-fns";

type TList = SearchMessageQuery["listSearchContext"]["items"][number];
interface ThreadHeaderProps {
  isRoom: boolean;
  title: string;
}

const ThreadHeader = (props: ThreadHeaderProps) => {
  const { title } = props;
  const router = useRouter();
  const { receiver, space } = useParams<Params & MessageParams>();
  const searchParams = useSearchParams();
  const pathName = usePathname();

  const {
    space: { spaceType },
  } = useSpace();
  const { name, roomSlug, isRoom, exitRoom } = useRoom();

  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestionBox, setShowSuggestionBox] = useState(false);

  const debounceValue = useDebounce(searchTerm, 300);

  const [searchMessage, { data, loading }] = useLazyQuery(SEARCH_MESSAGE);

  const suggestions = useMemo(() => {
    return data?.listSearchContext?.items.filter((list) => list?.content) || [];
  }, [data?.listSearchContext?.items]);

  const isMobile = useMediaQuery("md");
  const handleSearchMessage = async (searchText: string) => {
    try {
      await searchMessage({
        variables: {
          input: {
            context: searchText,
            space,
            room: roomSlug,
            limit: 20,
          },
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  React.useEffect(() => {
    handleSearchMessage(debounceValue);
  }, [debounceValue]);

  const { headline, icon, onGoBack } = useMemo(() => {
    let headline = title;
    console.log({ title });
    let icon = SPACE_ICON[spaceType.toLocaleUpperCase()];
    let onGoBack = null;
    if (receiver) {
      icon = faUser;
      headline = searchParams.get(SearchParams.MEMBER_NAME) ?? "";
      onGoBack = () => router.push(pathName.replace(receiver, ""));
    } else if (isRoom) {
      icon = faDoorOpen;
      headline = name;
      onGoBack = exitRoom!;
    }
    return { headline, icon, onGoBack };
  }, [
    exitRoom,
    isRoom,
    name,
    pathName,
    receiver,
    router,
    searchParams,
    spaceType,
    title,
  ]);

  const closeSuggestion = () => {
    setShowSuggestionBox(false);
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    setShowSuggestionBox(true); // Set isInputFocused to true when input is focused
  };
  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    closeSuggestion(); // Set isInputFocused to true when input is focused
  };

  // message List
  const list = React.useCallback((value: TList) => {
    const { content, senderProfile, createdAt } = value;

    const userName = `${senderProfile?.firstName}${senderProfile?.lastName}`
      ? `${senderProfile?.firstName} ${senderProfile?.lastName}`
      : senderProfile?.displayName;
    if (!content) {
      return "";
    }
    let timestamp = "";
    if (createdAt) {
      // Convert the timestamp to a Date object
      const date = new Date(+createdAt);
      if (isToday(date)) {
        // Format the date to "h:mm a" (e.g., "9:32 AM")
        timestamp = format(date, "h:mm a");
      } else {
        // Format the date to "MMM dd" (e.g., "Jul 20")
        timestamp = format(date, "MMM dd");
      }
    }
    let html = "";

    try {
      const perseContent: JSONContent = JSON.parse(content);
      html = generateHTML(perseContent, [
        StarterKit,
        TextAlign,
        Link,
        Image,
        Mention.configure({
          HTMLAttributes: {
            class: "mention",
          },
        }),
      ]);
    } catch (error) {
      html = content;
    }

    return (
      <div className={styles.userInfo}>
        <div className="flex ai-center">
          <Avatar
            src={senderProfile?.image || ""}
            className="mr-10"
            size={28}
          />
          <div className="flex direction-col gap-5">
            <p
              className={`${styles.userInfo__description} truncate line-clamp-one`}
              dangerouslySetInnerHTML={{ __html: html }}
            />
            <p className={styles.userInfo__timestamp}>{userName || ""}</p>
          </div>
        </div>
        <p className={styles.userInfo__timestamp}>{timestamp}</p>
      </div>
    );
  }, []);

  const onSuggestionClick = (suggestion: TList) => {
    router.push(
      `${pathName}?${SearchParams.MESSAGE_POINTER}=${suggestion?._id}`,
    );
    closeSuggestion(); // Close suggestion box when suggestion is clicked
  };

  console.log({ headline });

  return (
    <>
      <header className={styles.header}>
        <h3>
          {onGoBack && (
            <IconButton
              icon={faArrowLeft}
              variant="fade"
              onClick={onGoBack}
              className="mr-20"
            />
          )}
          <Icon icon={icon} size={20} color="#fd5109" />
          {headline || <Skeleton width={300} />}
        </h3>
        <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onReset={() => {
            setSearchTerm("");
            setShowSuggestionBox(false);
            router.push(pathName);
          }}
          searchContainerClassName={styles.searchInput}
          onFocus={handleInputFocus}
          // onBlur={handleInputBlur}
        />

        {!isMobile && (
          <Menu items={[{ title: "Archive", icon: faHome }]}>
            <IconButton icon={faEllipsisV} variant="fade" />
          </Menu>
        )}
      </header>
      <div className={styles.searchContainer}>
        <Suggestion
          suggestions={suggestions}
          onSuggestionClick={onSuggestionClick}
          loading={loading}
          isShowSuggestions={showSuggestionBox}
          style={{ top: 0 }}
        >
          {/* @ts-ignore */}
          {list}
        </Suggestion>
      </div>
    </>
  );
};

export default ThreadHeader;
