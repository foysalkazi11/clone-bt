"use client";
import { MediaContentFragment } from "@type/graphql";

function addContentToStream(content: Partial<MediaContentFragment>) {
  const uid = Date.now().toString();
  sessionStorage.setItem(uid, JSON.stringify(content));
  return uid;
}

export default addContentToStream;
