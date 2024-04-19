import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import React, { useState } from "react";
import styles from "./DatePickerModal.module.scss";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import Button from "@atomic/atoms/Button/Button.component";
import ReactDateRangePicker from "@atomic/atoms/Calender/DateRangePicker/DateRangePicker.component";
import ReactDatePicker from "@atomic/atoms/Calender/DatePicker/DatePicker.component";

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

type DatePickerModalProps = ModalProps & {
  onApply?: (value: Value) => void;
  datePickerOptions?: "date" | "dateRange" | null;
};

const DatePickerModal = ({ show, hideModal, onApply = () => {}, datePickerOptions = null }: DatePickerModalProps) => {
  const [valueDatePicker, onChangeDatePicker] = useState<Value>(new Date());
  const [valueDateRange, onChangeDateRange] = useState<Value>([new Date(), new Date()]);
  return (
    <Modal show={show} width="30rem" height="45rem" hideModal={hideModal}>
      <div className={styles.modal}>
        <IconButton icon={faTimes} size={24} iconSize={18} className={styles.modal__close} onClick={hideModal} />
        {datePickerOptions === "date" && (
          <div className={styles.modalContentContainer}>
            <ReactDatePicker
              className={styles.modalContentContainer__datePicker}
              value={valueDatePicker}
              onChange={onChangeDatePicker}
            />

            <Button
              className={styles.modalContentContainer__button}
              onClick={() => onApply && onApply(valueDatePicker)}
              color="secondary"
            >
              Apply
            </Button>
          </div>
        )}

        {datePickerOptions === "dateRange" && (
          <div className={styles.modalContentContainer}>
            <ReactDateRangePicker
              className={styles.modalContentContainer__datePicker}
              onChange={onChangeDateRange}
              value={valueDateRange}
            />
            <Button
              className={styles.modalContentContainer__button}
              onClick={() => onApply && onApply(valueDateRange)}
              color="secondary"
            >
              Apply
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default DatePickerModal;
