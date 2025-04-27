import { faArrowLeft, faPlus } from "@fortawesome/pro-light-svg-icons";
import { faTrash } from "@fortawesome/pro-solid-svg-icons";
import React, { Fragment, useState } from "react";

import styles from "./Ticket.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Tree from "@atomic/molecules/Tree/Tree.component";
import {
  FormProvider,
  SubmitHandler,
  useForm,
  useFormContext,
} from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TTicket, ticketSchema, ticketDefault } from "../Form.schema";

interface TicketsProps {
  active: string;
}
const Tickets = (props: TicketsProps) => {
  const { active } = props;

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<TTicket | null>(null);

  const onEdit = (data: TTicket) => {};

  const onCloseForm = () => {
    setShowForm(false);
    setFormData(null);
  };

  return (
    <TabContent id="tickets" value={active} className="ml-12 mr-12">
      {showForm ? (
        <TicketForm ticket={formData} onClose={onCloseForm} />
      ) : (
        <TicketList />
      )}
      {!showForm && (
        <button className={styles.button} onClick={() => setShowForm(true)}>
          <Icon icon={faPlus} className="mr-2" color="white" /> Add Ticket
        </button>
      )}
    </TabContent>
  );
};

const TicketList = ({ onDelete }: any) => {
  const { watch, getValues, setValue } = useFormContext();
  const tickets = watch("tickets");

  const deleteTicket = (ticket: string) => {
    const tickets = getValues("tickets");
    setValue(
      "tickets",
      tickets.filter((t: TTicket) => t.name !== ticket),
    );
  };

  return (
    <ul className={styles.tickets}>
      <li className={`${styles.tickets__item} ${styles.tickets__header}`}>
        <span>Ticket Name</span>
        <span>Quantity</span>
        <span>Price</span>
      </li>
      {tickets?.map((ticket: any) => (
        <li key={ticket.name} className={styles.tickets__item}>
          <span>
            <IconButton
              icon={faTrash}
              size={25}
              iconSize={15}
              onClick={() => deleteTicket(ticket.name)}
            />
            {ticket.name}
          </span>
          <span>{ticket.quantity}</span>
          <span>${ticket.price}</span>
        </li>
      ))}
    </ul>
  );
};

const TicketForm = ({ onClose }: any) => {
  const { getValues, setValue } = useFormContext();

  const methods = useForm<TTicket>({
    resolver: zodResolver(ticketSchema),
    defaultValues: ticketDefault,
  });

  const [keys, setKeys] = useState([]);
  const ticketHandler: SubmitHandler<TTicket> = (data) => {
    setValue("tickets", [...getValues("tickets"), { ...data, keys }]);
    onClose();
  };

  return (
    <FormProvider {...methods}>
      <div className={styles.form__header}>
        <IconButton
          icon={faArrowLeft}
          size={30}
          iconSize={20}
          iconColor="primary"
          onClick={onClose}
        />
        <h5>Tickets</h5>
      </div>
      <div className="row">
        <div className="col-12">
          <Textfield name="name" label="Package Name" className="mb-5" />
        </div>
        <div className="col-6">
          <Textfield
            type="number"
            name="price"
            label="Price"
            className="mb-5"
          />
        </div>
        <div className="col-6">
          <Textfield
            type="number"
            label="Quantity"
            className="mb-5"
            name="quantity"
          />
        </div>
        <div className="col-12">
          <Tree keys={keys} onChange={setKeys} />
        </div>
        <div className="col-12">
          <button
            className={styles.button}
            onClick={methods.handleSubmit(ticketHandler)}
          >
            Save Ticket
          </button>
        </div>
      </div>
    </FormProvider>
  );
};

export default Tickets;
