import { useMutation } from "@apollo/client";
import { SAVE_MESSAGE } from "@graphql/saved.graphql";
import { REACT_POST } from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";
import { EmojiClickData } from "emoji-picker-react";
import { useSpace } from "context/Space.context";

const useReactionOnMessage = () => {
  const { id: spaceId } = useSpace();
  const { id: userId, name } = useUser();

  const [reactMessage] = useMutation(REACT_POST);
  const handleReaction = (
    messageId: string,
    emojiData: Partial<EmojiClickData>,
  ) => {
    const code = emojiData.unified;
    const emoji = {
      name: emojiData.names![0],
      emoji: emojiData.emoji!,
      emojiCode: code!,
      skinTone: emojiData.activeSkinTone!,
      image: emojiData.imageUrl!,
    };

    reactMessage({
      variables: {
        input: {
          messageId: messageId,
          space: spaceId,
          ...emoji,
        },
      },
      optimisticResponse: {
        toggleReaction: "done",
      },
      update(cache) {
        cache.modify({
          id: cache.identify({ __typename: "Message", _id: messageId }),
          fields: {
            emojis(prevEmojis = [], { readField, toReference }) {
              const emojis: Message["emojis"] = [...prevEmojis];

              // Checking if the emoji is already in the list
              const item = emojis.find((emoji) => emoji.emojiCode === code);

              // If it is new reaction
              if (!item) {
                const userRef = toReference(`Member:${userId}`);
                if (!userRef) return prevEmojis;
                const newReactions = [
                  ...emojis,
                  {
                    __typename: "Emoji",
                    ...emoji,
                    userList: [
                      {
                        __typename: "EmojiUserList",
                        userId: userRef,
                      },
                    ],
                  },
                ];
                return newReactions;
              }

              const isUserReactExist = item!.userList!.some(
                (user) => readField("_id", user.userId) === userId,
              );

              // If the same reaction is clicked twice by the same user we should remove it
              if (isUserReactExist) {
                const newReactions: Message["emojis"] = [];
                emojis.forEach((emoji) => {
                  if (emoji.emojiCode === code) {
                    if (emoji.userList!.length === 1) return;
                    newReactions.push({
                      ...emoji,
                      userList: emoji.userList!.filter(
                        (user) => user.userId._id !== userId,
                      ),
                    });
                  } else newReactions.push(emoji);
                });
                return newReactions;
              } else {
                return emojis.map((emoji) =>
                  emoji.emojiCode === code
                    ? {
                        ...emoji,
                        userList: [
                          ...emoji.userList!,
                          { userId: { _id: userId, displayName: name } },
                        ],
                      }
                    : emoji,
                );
              }
            },
          },
        });
      },
    });
  };

  return handleReaction;
};

export default useReactionOnMessage;
