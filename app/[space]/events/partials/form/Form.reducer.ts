import { format } from "date-fns";

interface ITicket {
  name: string;
  price: number;
  quantity: number;
  /** ID of the rooms checked from the tree */
  rooms: string[];
  /** ID of the meetups checked from the tree */
  meetups?: string[];
}

export interface IForms {
  id: number | string;
  type: "Short Textfield" | "Long Textfield" | "Dropdown";
  label: string;
  required: boolean;
  options: string[];
}

interface IEvent {
  name: string;
  description: string;
  createdAtStringType: string;
  duration: number;
  tickets: ITicket[];
  forms: IForms[];
}

export const eventState: IEvent = {
  name: "",
  description: "",
  createdAtStringType: format(new Date(), "yyyy-MM-dd"),
  duration: 0,
  tickets: [],
  forms: [],
};

export const ACTIONS = {
  MODIFY_FIELDS: "MODIFY_FIELDS",
  CREATE_TICKET: "CREATE_TICKET",
  EDIT_TICKET: "EDIT_TICKET",
  DELETE_TICKET: "DELETE_TICKET",

  ADD_FIELD: "ADD_FIELD",
  MODIFY_FIELD: "MODIFY_FIELD",
  MODIFY_REQUIRED: "MODIFY_REQUIRED",
  REMOVE_FIELD: "REMOVE_FIELD",
  ADD_OPTION: "ADD_OPTION",
  REMOVE_OPTION: "REMOVE_OPTION",
  MODIFY_OPTION: "MODIFY_OPTION",
};

export function eventReducer(state: IEvent, { key, payload }: { key: keyof typeof ACTIONS; payload: any }) {
  switch (key) {
    // ABOUT
    case "MODIFY_FIELDS":
      return { ...state, [payload.key]: payload.value };

    // TICKET
    case "CREATE_TICKET":
      return { ...state, tickets: [...state.tickets, payload] };
    case "EDIT_TICKET":
      return { ...state, tickets: [...state.tickets, payload] };
    case "DELETE_TICKET":
      return { ...state, tickets: state.tickets.filter((ticket) => ticket.name !== payload.name) };

    // FORMS
    case "ADD_FIELD":
      return {
        ...state,
        forms: [...state.forms, { id: Date.now(), label: "", options: [], required: false, type: payload.type }],
      };
    case "MODIFY_FIELD":
      return {
        ...state,
        forms: state.forms.map((form) => {
          if (form.id === payload.formId) {
            return {
              ...form,
              label: payload.value,
            };
          } else return form;
        }),
      };
    case "MODIFY_REQUIRED":
      return {
        ...state,
        forms: state.forms.map((form) => {
          if (form.id === payload.formId) {
            return {
              ...form,
              required: payload.checked,
            };
          } else return form;
        }),
      };
    case "REMOVE_FIELD":
      return {
        ...state,
        forms: state.forms.filter((form) => form.id !== payload.formId),
      };
    case "ADD_OPTION":
      return {
        ...state,
        forms: state.forms.map((form) => {
          if (form.id === payload.formId) {
            return {
              ...form,
              options: [...form.options, ""],
            };
          } else return form;
        }),
      };
    case "MODIFY_OPTION":
      return {
        ...state,
        forms: state.forms.map((form) => {
          if (form.id === payload.formId) {
            return {
              ...form,
              options: form.options.map((option, index) => {
                if (index === payload.optionIdx) {
                  return payload.value;
                } else {
                  return option;
                }
              }),
            };
          } else return form;
        }),
      };
    case "REMOVE_OPTION":
      return {
        ...state,
        forms: state.forms.map((form) => {
          if (form.id === payload.formId) {
            return {
              ...form,
              options: form.options.filter((option, index) => index !== payload.optionIdx && option !== payload.value),
            };
          } else return form;
        }),
      };
    default:
      return state;
  }
}
