import { z } from "zod";

// TICKETS
export const ticketSchema = z.object({
  name: z.string().max(5),
  price: z.coerce.number().min(1),
  quantity: z.coerce.number().min(1),
  rooms: z.array(z.string()),
});
export type TTicket = z.infer<typeof ticketSchema>;
export const ticketDefault: TTicket = {
  name: "",
  price: 0,
  quantity: 0,
  rooms: [],
};

//FORMS
export const formSchema = z.object({
  type: z.string(),
  label: z.string(),
  required: z.boolean(),
  options: z.array(z.object({ option: z.string() })),
});
export type TForm = z.infer<typeof formSchema>;
export const formDefault: TForm = {
  type: "",
  label: "",
  required: false,
  options: [],
};

// EVENT
export const eventSchema = z.object({
  name: z.string().max(5),
  description: z.string().min(1),
  duration: z.coerce.number().min(1),
  createdAtStringType: z.date(),
  tickets: z.array(ticketSchema),
  forms: z.array(formSchema),
});
export type TEvent = z.infer<typeof eventSchema>;
export const eventDefault: TEvent = {
  name: "",
  description: "",
  duration: 0,
  createdAtStringType: new Date(),
  tickets: [],
  forms: [],
};
