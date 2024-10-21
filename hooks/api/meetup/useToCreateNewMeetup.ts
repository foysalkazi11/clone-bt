import { useMutation } from "@apollo/client";
import notification from "@atomic/atoms/Notification.component";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import { AVMeetupType } from "@av-meetup-core/enums";
import {
  CreateMeetupInput,
  CreateMeetupParticipantInput,
} from "@av-meetup-core/types";
import { useMeetup } from "@av-meetup-react/contexts";
import { CREATE_NEW_MEET_FOR_STREAM } from "@graphql/meetup.graphql";
import {
  MeetForStreamInput,
  MeetStatusEnum,
  MeetUsersTypeEnum,
  MeetupTypeEnum,
} from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter } from "next/navigation";
import React from "react";
import routes from "routes";

export const useToCreateNewMeetup = () => {
  const { actions, service } = useMeetup();
  const handleCreateMeetup = async (value: CreateMeetupInput) => {
    if (!service) throw new Error("Not able to create new meetup ");
    //   const dataToSend: CreateMeetupInput = {
    //     spaceId: (space as string) || "",
    //     title: value.meetupName,
    //     description: value.description || "",
    //     type: AVMeetupType.Meeting,
    //     participants: selectedUsers?.map((user) => ({
    //       email: user?.email || "",
    //       id: user?._id,
    //     })),
    //   };
    try {
      const response = await service.createMeetup(value);

      return response;
    } catch (error: any) {
      throw new Error(error);
    }
  };
  return handleCreateMeetup;
};

export const useToCreateNewMeetupForStream = () => {
  const handleToUpdateCacheMessage = useUpdateCacheMessage();
  const [createNewMeetupForStream] = useMutation(CREATE_NEW_MEET_FOR_STREAM, {
    update(cache, { data }) {
      if (!data || !data?.createNewMeetForStream) return;
      //addMessageToThread(cache, data?.createMessage);
      handleToUpdateCacheMessage(cache, data?.createNewMeetForStream);
    },
  });

  const handleCreateMeetupForStream = async (input: MeetForStreamInput) => {
    //   const isRoom = room !== "room";
    //   const input: MeetForStreamInput = {
    //     ...meetupInfo,
    //     // tenant: tenant as string,
    //     space: space as string,
    //     room: isRoom ? (room as string) : null,
    //     // createdBy: userId,
    //     meetUsersType: MeetUsersTypeEnum.EntityType,
    //     meetupType: MeetupTypeEnum.MeetNow,
    //     users: selectedUsers?.map((user) => user?._id),
    //     meetStatus: MeetStatusEnum.Created,
    //   };
    try {
      await createNewMeetupForStream({ variables: { input } });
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
  const handleCreateMeetupForStream = useToCreateNewMeetupForStream();
  const { space, room } = useParams();
  const [crateMeetupLoading, setCreateMeetupLoading] = React.useState(false);
  const router = useRouter();
  const { toSpace } = useNavigation();
  const isRoom = room !== "room";

  const handleCreateOneToOneMeetup = async (value: TOneToOneMeetupInput) => {
    const dataToSend: CreateMeetupInput = {
      spaceId: (space as string) || "",
      title: value.meetupName,
      description: value.description || "",
      type: AVMeetupType.DMMeet,
      participants: [value.participants],
    };
    setCreateMeetupLoading(true);
    try {
      const response = await handleCreateNewMeetup(dataToSend);

      const input: MeetForStreamInput = {
        meetId: response.id || "",
        name: response.title,
        description: response.description || "",
        // tenant: tenant as string,
        space: space as string,
        room: isRoom ? (room as string) : null,
        // createdBy: userId,
        meetUsersType: MeetUsersTypeEnum.OneToOne,
        meetupType: MeetupTypeEnum.Meet,
        //    users: selectedUsers?.map((user) => user?._id),
        meetStatus: MeetStatusEnum.Created,
        receiverId: value?.participants?.id,
      };

      await handleCreateMeetupForStream(input);
      setCreateMeetupLoading(false);
      return response;
      //   router.push(
      //     toSpace(
      //       {
      //         page: routes.library.participants,
      //         extension: [value?.userId!, "mirror"],
      //         //   queryParams: {
      //         //     [SearchParams.MEMBER_NAME]: member?.displayName!,
      //         //   },
      //       },
      //       isRoom,
      //     ),
      //   );
    } catch (error: any) {
      setCreateMeetupLoading(false);
      console.log(error);

      throw new Error(error);
      //notification("error", error?.message || "Create Meetup Failed");
    }
  };

  return { handleCreateOneToOneMeetup, crateMeetupLoading };
};
