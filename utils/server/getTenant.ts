import { headers } from "next/headers";

function getTenant() {
  const headersList = headers();
  const host = headersList.get("host");
  const link = headersList.get("referer");

  const http = link?.split(host!)[1].replace("/", "");
  const tenant = http?.split("/")[0];

  return tenant;
}

export default getTenant;
