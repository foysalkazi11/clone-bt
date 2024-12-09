const generatePrivateMessage = (userId: string, userName: string) => {
  return `{"type":"doc","content":[{"type":"paragraph","attrs":{"textAlign":"left"},"content":[{"type":"PRIVATE_MENTION","attrs":{"id":{"_id":${userId},"char":"!"},"label":${userName}}},{"type":"text","text":" "}]}]}`;
};

export default generatePrivateMessage;
