"use client";
import { useEffect } from "react";
import usePages from "./hooks/usePages";
import { redirect, useParams, usePathname } from "next/navigation";

const NotionDefault = () => {
  const pages = usePages();
  const pathname = usePathname();

  if (pages.length === 0) return;
  redirect(`${pathname}/${pages[0].id}`);

  return <></>;
};

export default NotionDefault;
