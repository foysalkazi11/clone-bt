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

// EVENT
export const eventSchema = z.object({
  name: z.string().max(5),
  description: z.string().min(1),
  duration: z.coerce.number().min(1),
  createdAtStringType: z.date(),
  tickets: z.array(ticketSchema),
});

export type TEvent = z.infer<typeof eventSchema>;

export const eventDefault: TEvent = {
  name: "",
  description: "",
  duration: 0,
  createdAtStringType: new Date(),
  tickets: [],
};
