import { GET_TENANT_INFO, GET_TENANT_META_INFO } from "@graphql/tenant.graphql";
import NotificationProvider from "context/Notification.context";
import TenantProvider from "context/Tenant.context";
import { getClient } from "library/apollo/server";
import { Metadata, ResolvingMetadata } from "next";
import Head from "next/head";
import React, { Fragment } from "react";
interface TenantLayoutProps {
  params: {
    tenant: string;
  };
  children: React.ReactNode;
  header: React.ReactNode;
}

const TenantLayout = async ({
  children,
  header,
  params,
}: TenantLayoutProps) => {
  const { tenant } = params;

  const client = getClient();
  const { data } = await client.query({
    query: GET_TENANT_INFO,
    variables: {
      tenantId: tenant,
    },
  });

  const result = data.getATenantByTenantIdGlobal;

  return (
    <Fragment>
      <Head>
        <link
          rel="stylesheet"
          href={`https://bigtopa-bucket.s3.amazonaws.com/${params}/variable.css`}
        />
      </Head>
      <TenantProvider slug={tenant} tenant={result}>
        <NotificationProvider>
          {header}
          {children}
        </NotificationProvider>
      </TenantProvider>
    </Fragment>
  );
};

export default TenantLayout;

export async function generateMetadata(
  { params, searchParams }: PageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  // read route params
  const { tenant } = params;

  // fetch data
  const client = getClient();
  const { data } = await client.query({
    query: GET_TENANT_META_INFO,
    variables: {
      tenantId: tenant,
    },
  });

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];
  const metaData = data.getATenantByTenantIdGlobal;
  const url = `https://app.bigtopa.com/${tenant}`;
  return {
    title: metaData.tenantName,
    description: metaData.description,
    icons: metaData.logo,
    openGraph: {
      type: "website",
      url,
      title: metaData.tenantName! || "",
      description: metaData.description! || "",

      images: [metaData.logo!, ...previousImages],
    },
    twitter: {
      card: "summary_large_image",
      site: url,
      creator: "@bigtopa",
      title: metaData.tenantName! || "",
      description: metaData.description! || "",
      images: [metaData.logo!, ...previousImages],
    },
  };
}
