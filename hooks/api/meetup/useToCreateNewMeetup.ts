import { ApolloCache, useMutation } from "@apollo/client";
import notification from "library/notification";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { AVMeetupType } from "@av-meetup-core/enums";
import {
  CreateMeetupInput,
  CreateMeetupParticipantInput,
  MeetupUpdateInput,
  CreateDirectCallDto,
} from "@av-meetup-core/types";
import { useMeetup } from "@av-meetup-react/contexts";
import { addDirectMessageToThread } from "@graphql/cache/_message";
import {
  CREATE_NEW_MEET_FOR_STREAM,
  REMOVE_A_MEET_FOR_STREAM,
} from "@graphql/meetup.graphql";
import {
  MeetForStreamInput,
  MeetStatusEnum,
  MeetUsersTypeEnum,
  MeetupTypeEnum,
} from "@type/graphql";
import { useUser } from "context/Auth.context";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter } from "next/navigation";
import React from "react";
import routes from "routes";
import { useCreateChatId } from "../direct-message/useStartConversation";
import { useMeetupContext } from "context/Meetup.context";

export const useToCreateNewMeetup = () => {
  const { service } = useMeetup();
  const handleCreateMeetup = async (value: CreateMeetupInput) => {
    if (!service) throw new Error("Not able to create new meetup ");
    try {
      const response = await service.createMeetup(value);

      return response;
    } catch (error: any) {
      throw new Error(error);
    }
  };
  return handleCreateMeetup;
};

export const useToCreateNewDirectCall = () => {
  const { service } = useMeetup();
  const handleCreateNewDirectCall = async (value: CreateDirectCallDto) => {
    if (!service) throw new Error("Not able to create new meetup ");
    try {
      const response = await service.createDirectCallMeetup(value);

      return response;
    } catch (error: any) {
      throw new Error(error);
    }
  };
  return handleCreateNewDirectCall;
};

export const useToUpdateMeetup = () => {
  const { service } = useMeetup();
  const handleUpdateMeetup = async (value: MeetupUpdateInput) => {
    if (!service) throw new Error("Not able to create new meetup ");
    try {
      const response = await service.updateMeetup(value);

      return response;
    } catch (error: any) {
      throw new Error(error);
    }
  };
  return handleUpdateMeetup;
};
export const useReschedulePastMeetup = () => {
  const { service } = useMeetup();
  const handleReschedulePastMeetup = async (
    meetupId: string,
    value: MeetupUpdateInput,
  ) => {
    if (!service) throw new Error("Not able to reschedule meetup ");
    try {
      const response = await service.reScheduleMeetup(meetupId, value);

      return response;
    } catch (error: any) {
      throw new Error(error);
    }
  };
  return handleReschedulePastMeetup;
};

export const useToRemoveMeetupAndStream = () => {
  const [removeAMeetForStream] = useMutation(REMOVE_A_MEET_FOR_STREAM);
  const { service } = useMeetup();

  const handleRemoveMeetup = async (
    meetupId: string,
    messageId: string = "",
  ) => {
    if (!service) throw new Error("Unable to remove meetup ");
    try {
      await service.deleteMeetup(meetupId);
      await removeAMeetForStream({
        variables: { meetId: meetupId },
        update(cache, { data }) {
          cache.evict({ id: `Message:${messageId}` });
        },
      });
      notification("success", "Meetup remove successfully");
    } catch (error: any) {
      notification("error", "Failed to remove meetup");
    }
  };

  return handleRemoveMeetup;
};

export const useToCreateNewMeetupForStream = () => {
  const [createNewMeetupForStream] = useMutation(CREATE_NEW_MEET_FOR_STREAM);

  const handleCreateMeetupForStream = async (
    input: MeetForStreamInput,
    onUpdateCache: (cache: ApolloCache<object>, message: Message) => void,
  ) => {
    try {
      const response = await createNewMeetupForStream({
        variables: { input },
        update(cache, { data }) {
          if (!data || !data?.createNewMeetForStream) return;
          //addMessageToThread(cache, data?.createMessage);
          onUpdateCache(cache, data?.createNewMeetForStream);
        },
      });
      // console.log(
      //   "createNewMeetupForStream",
      //   response.data?.createNewMeetForStream,
      // );
      return response.data?.createNewMeetForStream;
    } catch (error: any) {
      throw new Error(error);
    }
  };

  return handleCreateMeetupForStream;
};

export type TOneToOneMeetupInput = {
  meetupName: string;
  description: string;
  participants: CreateMeetupParticipantInput;
  userId: string;
};

export const useToCreateOneToOneMeetup = () => {
  const handleCreateNewMeetup = useToCreateNewMeetup();
  //const handleGetAllSessions=useToGetAllSessions();
  //const handledirectcallmeetup = useToCreateNewMeetdiresctcallup();
  const handleCreateMeetupForStream = useToCreateNewMeetupForStream();
  const { space, room } = useParams();
  const [crateMeetupLoading, setCreateMeetupLoading] = React.useState(false);
  const user = useUser();
  const router = useRouter();
  const navigation = useNavigation();
  const isRoom = room !== "room";
  const handleCreateChatId = useCreateChatId();
  const { meetupDirectMeet } = useMeetupContext();

  const handleCreateOneToOneMeetup = async (
    member: Member,
    participants?: CreateMeetupParticipantInput[] | undefined,
  ) => {
    meetupDirectMeet.setDirectMeetState({
      ...meetupDirectMeet?.state,
      show: true,
      userSide: "Caller",
      callerData: {
        userId: user?.id,
        displayName: user?.name,
        ...user,
      },
      receiverData: {
        ...member,
        userId: member?._id,
      },
    });

    const dataToSend: CreateMeetupInput = {
      spaceId: (space as string) || "",
      roomId: isRoom ? (room as string) : "",
      title: `${member?.displayName || ""} and ${user?.name || ""} `,
      description: `Meeting with ${member?.displayName} and ${user?.name || ""}`,
      type: AVMeetupType.DMMeet,
      participants: participants?.length
        ? [...participants]
        : [
            {
              id: member?._id || "",
              email: member?.email || "",
            },
          ],
    };

    setCreateMeetupLoading(true);
    try {
      const response = await handleCreateNewMeetup(dataToSend);
      const chatId = await handleCreateChatId(
        participants?.length
          ? participants?.map((participant) => participant.id)
          : [member?._id!],
      );

      const input: MeetForStreamInput = {
        meetId: response.id || "",
        name: response.title,
        description: response.description || "",
        // tenant: tenant as string,
        space: space as string,
        // spaceId: "",
        room: isRoom ? (room as string) : null,
        // createdBy: userId,
        meetUsersType: MeetUsersTypeEnum.OneToOne,
        meetupType: MeetupTypeEnum.Meet,
        //    users: selectedUsers?.map((user) => user?._id),
        meetStatus: MeetStatusEnum.Created,
        chatId: chatId?.createNewChat || "",
        receiverId: chatId?.createNewChat || "",
      };

      const data = await handleCreateMeetupForStream(
        input,
        (cache, message) => {
          const isMyMessage = message.senderId === user?.id;
          // console.log(message, isMyMessage);

          if (isMyMessage) {
            addDirectMessageToThread(cache, message);
          }
        },
      );

      setCreateMeetupLoading(false);
      meetupDirectMeet.setDirectMeetState({
        ...meetupDirectMeet?.state,

        show: true,
        userSide: "Caller",
        callerData: {
          userId: user?.id,
          displayName: user?.name,
          ...user,
        },
        receiverData: {
          ...member,
          userId: member?._id,
        },
        currentFeedbackData: {
          ...meetupDirectMeet?.state?.currentFeedbackData,
          ...input,
        },
      });
      // return response;
      // router.push(
      //   navigation.toSpace({
      //     space: "home",
      //     page: routes.library.messages,
      //     extension: [
      //       chatId?.createNewChat || data?.chatId || "",
      //       "conversation",
      //       "mirror",
      //     ],
      //     queryParams: {
      //       meetup: response?.id || "",
      //     },
      //   }),
      // );

      // router.push(
      //   navigation.toSpace({
      //     page: routes.library.participants,
      //     extension: [member?._id!, "mirror"],
      //     queryParams: {
      //       [SearchParams.MEMBER_NAME]: member?.displayName!,
      //       meetup: response?.id || "",
      //       chatId: data?.chatId || "",
      //     },
      //   }),
      // );
    } catch (error: any) {
      setCreateMeetupLoading(false);
      console.log(error);

      //throw new Error(error);
      notification("error", error?.message || "Create Meetup Failed");
    }
  };

  //     member: Member,
  //     participants?: CreateMeetupParticipantInput[] | undefined,
  //   ) => {

  // //    const participant: CreateParticipantDto = {

  // //   email: member.email,
  // //   id: member._id,

  // // };
  // handleGetAllSessions();
  // handleGetAllSessions("6780bee03058ece8e8183c34");

  //     const dataToSend: CreateDirectCallDto = {
  //       spaceId: (space as string) || "",
  //       roomId: isRoom ? (room as string) : "",
  //       to:  participants?.length
  //         ? [...participants]
  //         : [
  //             {
  //               id: member?._id || "",
  //               email: member?.email || "",
  //             },
  //           ],
  //     };
  // console.log("member",member,dataToSend);
  //     setCreateMeetupLoading(true);
  //     try {
  //       const response = await handledirectcallmeetup(dataToSend);
  //       const chatId = await handleCreateChatId(
  //         participants?.length
  //           ? participants?.map((participant) => participant.id)
  //           : [member?._id!],
  //       );

  //       const input: MeetForStreamInput = {
  //         meetId: response.id || "",
  //         name: response.title,
  //         description: response.description || "",
  //         // tenant: tenant as string,
  //         space: space as string,
  //         // spaceId: "",
  //         room: isRoom ? (room as string) : null,
  //         // createdBy: userId,
  //         meetUsersType: MeetUsersTypeEnum.OneToOne,
  //         meetupType: MeetupTypeEnum.Meet,
  //         //    users: selectedUsers?.map((user) => user?._id),
  //         meetStatus: MeetStatusEnum.Created,
  //         chatId: chatId?.createNewChat || "",
  //         receiverId: chatId?.createNewChat || "",
  //       };

  //       const data = await handleCreateMeetupForStream(
  //         input,
  //         (cache, message) => {
  //           const isMyMessage = message.senderId === receiverId;
  //           // console.log(message, isMyMessage);

  //           if (isMyMessage) {
  //             addDirectMessageToThread(cache, message);
  //           }
  //         },
  //       );

  //       setCreateMeetupLoading(false);
  //       // return response;
  //       router.push(
  //         navigation.toSpace({
  //           space: "home",
  //           page: routes.library.messages,
  //           extension: [
  //             chatId?.createNewChat || data?.chatId || "",
  //             "conversation",
  //             "mirror",
  //           ],
  //           queryParams: {
  //             meetup: response?.id || "",
  //           },
  //         }),
  //       );

  //       // router.push(
  //       //   navigation.toSpace({
  //       //     page: routes.library.participants,
  //       //     extension: [member?._id!, "mirror"],
  //       //     queryParams: {
  //       //       [SearchParams.MEMBER_NAME]: member?.displayName!,
  //       //       meetup: response?.id || "",
  //       //       chatId: data?.chatId || "",
  //       //     },
  //       //   }),
  //       // );
  //     } catch (error: any) {
  //       setCreateMeetupLoading(false);
  //       console.log(error);

  //       //throw new Error(error);
  //       notification("error", error?.message || "Create Meetup Failed");
  //     }
  //   };
  return { handleCreateOneToOneMeetup, crateMeetupLoading };
};

export const useToCreateDirectCallMeetup = () => {
  const handleCreateNewDirectCall = useToCreateNewDirectCall();
  const handleCreateMeetupForStream = useToCreateNewMeetupForStream();
  const { space, room } = useParams();
  const [crateDirectCallLoading, setCreateDirectCallLoading] =
    React.useState(false);
  const { id: receiverId, name } = useUser();
  const router = useRouter();
  const navigation = useNavigation();
  const isRoom = room !== "room";
  const handleCreateChatId = useCreateChatId();

  const handleCreateDirectCallMeetup = async (
    member: Member,
    participants?: CreateMeetupParticipantInput[] | undefined,
  ) => {
    const dataToSend: CreateMeetupInput = {
      spaceId: (space as string) || "",
      roomId: isRoom ? (room as string) : "",
      title: `${member?.displayName || ""} and ${name || ""} `,
      description: `Meeting with ${member?.displayName} and ${name || ""}`,
      type: AVMeetupType.DirectCall,
      participants: participants?.length
        ? [...participants]
        : [
            {
              id: member?._id || "",
              email: member?.email || "",
            },
          ],
    };
    const dataCreateDC: CreateDirectCallDto = {
      spaceId: (space as string) || "",
      roomId: isRoom ? (room as string) : "",
      // title: `${member?.displayName || ""} and ${name || ""} `,
      // description: `Meeting with ${member?.displayName} and ${name || ""}`,
      // type: AVMeetupType.DirectCall,
      to: participants?.length
        ? [...participants]
        : [
            {
              id: member?._id || "",
              email: member?.email || "",
            },
          ],
    };

    setCreateDirectCallLoading(true);

    try {
      const response = await handleCreateNewDirectCall(dataCreateDC);
      // const chatId = await handleCreateChatId(
      //   participants?.length
      //     ? participants?.map((participant) => participant.id)
      //     : [member?._id!],
      // );

      // const input: MeetForStreamInput = {
      //   meetId: response.id || "",
      //   name: `${member?.displayName || ""} and ${name || ""} `,
      //   description: `Meeting with ${member?.displayName} and ${name || ""}`,
      //   // tenant: tenant as string,
      //   space: space as string,
      //   // spaceId: "",
      //   room: isRoom ? (room as string) : null,
      //   // createdBy: userId,
      //   meetUsersType: MeetUsersTypeEnum.OneToOne,
      //   meetupType: MeetupTypeEnum.DirectCall,
      //   //    users: selectedUsers?.map((user) => user?._id),
      //   meetStatus: MeetStatusEnum.Created,
      //   chatId: chatId?.createNewChat || "",
      //   receiverId: chatId?.createNewChat || "",
      // };

      // const data = await handleCreateMeetupForStream(
      //   input,
      //   (cache, message) => {
      //     const isMyMessage = message.senderId === receiverId;
      //     // console.log(message, isMyMessage);

      //     if (isMyMessage) {
      //       addDirectMessageToThread(cache, message);
      //     }
      //   },
      // );

      setCreateDirectCallLoading(false);
    } catch (error: any) {
      setCreateDirectCallLoading(false);
      console.log(error);

      //throw new Error(error);
      notification("error", error?.message || "Create Meetup Failed");
    }
  };

  return { handleCreateDirectCallMeetup, crateDirectCallLoading };
};
