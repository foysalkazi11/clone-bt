"use client";
import { useSpace } from "context/Space.context";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";

const AppsPage = () => {
  const { id, tenant } = useSpace();
  const [items, setItems] = useState(
    [...new Array(100)].map((_, index) => index),
  );
  return (
    <Fragment>
      <div>
        <button
          onClick={() => {
            setItems((prev) => [Math.random(), ...prev]);
          }}
        >
          Add
        </button>
      </div>
      <div className={styles.app}>
        {items.map((number, index) => {
          return <h3 key={index}>{number}</h3>;
        })}
      </div>
    </Fragment>
  );
};

export default AppsPage;
