import React, { useMemo } from "react";
import TabFilterOption from "../TabFilterOption/TabFilterOpiton.component";
import styles from "./DateSelect.module.scss";
import { useForm } from "react-hook-form";
import { isEmptyObj } from "utils/object";
import Button from "@atomic/atoms/Button/Button.component";

import notification from "@atomic/atoms/Notification.component";
import { formatDateForJoinDate, isGreaterThanValid } from "../utils";
const dataSelectOptions: Array<keyof typeof defaultValues> = [
  "Greater Than",
  "Equal To",
  "Less Than",
];

type TDefaultValues = {
  "Less Than": string;
  "Greater Than"?: string;
  "Equal To"?: string;
};

const defaultValues: TDefaultValues = {
  "Less Than": "",
  "Greater Than": "",
  "Equal To": "",
};

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

type DateSelectProps = {
  addTag?: (newTag: TUserFilterCriteria) => void;
};
const initialActiveTabs: Array<keyof typeof defaultValues> = ["Greater Than"];
const DateSelect = ({ addTag = () => {} }: DateSelectProps) => {
  const [activeTab, setActiveTab] = React.useState(initialActiveTabs);

  const { register, handleSubmit } = useForm({ defaultValues });
  const isTabExist = (value: keyof typeof defaultValues) =>
    activeTab.includes(value);

  const formatDateValue = (date: string | undefined): string => {
    return date
      ? formatDateForJoinDate(date)
      : formatDateForJoinDate(new Date());
  };

  const dataPickerValue = (result: TDefaultValues) => {
    let filterCriteria: TUserFilterCriteria = {} as TUserFilterCriteria;
    if (isEmptyObj(result)) return notification("error", "No value selected");
    if (activeTab.length === 0)
      return notification("error", "No active Tab selected");
    if (activeTab.length > 1) {
      if (!result["Less Than"] || !result["Greater Than"])
        return notification("error", "Select both value");
    }
    if (activeTab.length === 1) {
      if (!result[activeTab[0]])
        return notification("error", `Select value for ${activeTab[0]}`);
    }

    if (activeTab.includes("Less Than") && activeTab.includes("Greater Than")) {
      const dateBetweenForm = formatDateValue(result["Greater Than"]);
      const dateBetweenTo = formatDateValue(result["Less Than"]);
      if (!isGreaterThanValid(dateBetweenForm, dateBetweenTo))
        return notification("error", "Invalid date range");

      filterCriteria = {
        filterCriteria: "Join Date",
        value: { between: { from: dateBetweenForm, to: dateBetweenTo } },
      };
    } else {
      const value = activeTab[0];
      let date: string;

      if (value === "Less Than") {
        date = formatDateValue(result["Less Than"]);
        filterCriteria = {
          filterCriteria: "Join Date",
          value: { before: date },
        };
      } else if (value === "Greater Than") {
        date = formatDateValue(result["Greater Than"]);
        filterCriteria = {
          filterCriteria: "Join Date",
          value: { after: date },
        };
      } else {
        date = formatDateValue(result["Equal To"]);
        filterCriteria = { filterCriteria: "Join Date", value: { at: date } };
      }
    }

    addTag(filterCriteria);
  };

  const handleClickTab = (value: keyof typeof defaultValues) => {
    const isPreviousValueLessThanOrGraterThan =
      activeTab.includes("Less Than") || activeTab.includes("Greater Than");
    if (
      (value === "Less Than" || value === "Greater Than") &&
      isPreviousValueLessThanOrGraterThan
    ) {
      if (isTabExist(value)) {
        setActiveTab(activeTab.filter((item) => item !== value));
      } else {
        setActiveTab((prev) => [...prev, value]);
      }
    } else {
      setActiveTab([value]);
    }
  };

  const inputPosition = useMemo(() => {
    let position = "";
    if (activeTab.length > 1) {
      position = "space-between";
    } else {
      const value = activeTab[0];
      if (value === "Less Than") {
        position = "right";
      } else if (value === "Greater Than") {
        position = "left";
      } else {
        position = "center";
      }
    }
    return position;
  }, [activeTab]);

  return (
    <div>
      <TabFilterOption
        options={dataSelectOptions}
        isActiveTab={isTabExist}
        handleClickTab={handleClickTab}
      />
      <form onSubmit={handleSubmit(dataPickerValue)}>
        <div
          className={styles.inputDateContainer}
          style={{ justifyContent: inputPosition }}
        >
          {dataSelectOptions.map((item, index) => {
            const isActiveTab = isTabExist(item);
            return (
              <input
                {...register(item)}
                name={item}
                key={item}
                type="date"
                className={`${styles.inputDateContainer__input} ${
                  isActiveTab ? "" : styles["inputDateContainer__input--hide"]
                }`}
              />
            );
          })}
        </div>

        <Button
          className={styles.submitButton}
          type="submit"
          color="primary"
          variant="outlined"
        >
          Apply
        </Button>
      </form>
    </div>
  );
};

export default DateSelect;
