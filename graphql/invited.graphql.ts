import { gql } from "@type/gql";

export const GET_TENANT_INVITE_INFO = gql(`
  query GetTenantInviteInfo($input: GetTenantInviteInfoInput!) {
  getTenantInviteInfo(input: $input) {
    tenantInvites {
			_id
			email
			firstName
			lastName
			status
			displayName
			message
			role
			createdBy {
				_id
				email
				firstName
				lastName
				displayName
				image
			}
			createdAt
		}
    total
  }
}
`);
export const GET_SPACE_INVITE_INFO = gql(`
  query GetSpaceInviteInfo($input: GetSpaceInviteInput!) {
  getSpaceInviteInfo(input: $input) {
    spaceInvites{
				_id
		userId{
			_id
			email
			displayName
            firstName
            lastName
            image
		}
		tenantId
		role
		status
		message
		joinDate
		createdBy{
			_id
			email
			firstName
			image
			displayName
		}
		createdAt
	}
    total
  }
}
`);

export const WITHDRAW_INVITE = gql(`
  mutation WithdrawInvite($input: WithdrawInviteInput!) {
    withdrawInvite(input: $input)
  }`);

export const ACCEPT_ROOM_INVITE = gql(`
  mutation AcceptRoomInvite($token: String!) {
  acceptRoomInvite(token: $token)
}`);
