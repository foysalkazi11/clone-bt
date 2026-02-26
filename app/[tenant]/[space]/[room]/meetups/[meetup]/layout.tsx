import { Metadata, ResolvingMetadata } from "next";
import { createDynamicMetadata } from "utils/createMetadata";

interface MeetupLayoutProps {
  params: {
    tenant: string;
    space: string;
    room: string;
    meetup: string;
  };
  children: React.ReactNode;
}

const MeetupLayout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export default MeetupLayout;

type MetadataProps = {
  params: Promise<{
    tenant: string;
    space: string;
    room: string;
    meetup: string;
  }>;
};

export async function generateMetadata(
  { params }: MetadataProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return await createDynamicMetadata({ params: params as Promise<Params>, searchParams: undefined }, parent);
}
