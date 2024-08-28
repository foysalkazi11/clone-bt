export interface StreamsProps extends PostProps {
  streams: SpaceMessageQuery["listMessagesForSpace"]["items"];
}
export const Streams = (props: StreamsProps) => {
  const { streams, onSubscribe, ...postProps } = props;
  useEffect(() => {
    if (onSubscribe) onSubscribe();
  });
  return streams.map((stream) => (
    <Post key={stream._id} {...stream} {...postProps} />
  ));
};
