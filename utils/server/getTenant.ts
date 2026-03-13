import { headers } from "next/headers";

async function getTenant() {
  const headersList = await headers();
  const host = headersList.get("host");
  const link = headersList.get("referer");

  const http = link?.split(host!)[1].replace("/", "");
  const tenant = http?.split("/")[0];

  return tenant;
}

export default getTenant;
