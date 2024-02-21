"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faUserGear } from "@fortawesome/pro-light-svg-icons";
import { id } from "date-fns/locale";
import { useSpace } from "hooks/useSpace";
import Link from "next/link";
import React from "react";

const AppsPage = () => {
  const { id, tenant } = useSpace();

  return (
    <SpaceWrapper>
      <Actionbar title="Apps" onSearch={() => {}}>
        <Link href={`/${tenant}/${id}/participants/settings`}>
          <IconButton icon={faUserGear} size={30} iconSize={23} />
        </Link>
      </Actionbar>
    </SpaceWrapper>
  );
};

export default AppsPage;
