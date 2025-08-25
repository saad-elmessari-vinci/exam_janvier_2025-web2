import path from "node:path";
import { Ticket, NewTicket } from "../types";
import { parse, serialize } from "../utils/json";
const jsonDbPath = path.join(__dirname, "/../data/tickets.json");

const defaultTickets: Ticket[] = [
    {
        id: 1,
        title: "test1",
        description: "test1",
        nameUser: "user",
        dateCreation: new Date().toDateString() 
    },
];

function createTicket(newTicket: NewTicket, username: string): Ticket | undefined {
    const tickets = parse(jsonDbPath, defaultTickets);
    const existingTitle = tickets.find((ticket) => ticket.title === newTicket.title);
    if (existingTitle) {
        return undefined;
    }
    const lastId = tickets[tickets.length - 1].id;
    const ticket: Ticket = { id: lastId + 1, ...newTicket, nameUser: username, dateCreation: new Date().toDateString()  };
    const updatedTickets = [...tickets, ticket];
    serialize(jsonDbPath, updatedTickets);
    return ticket;
}

export { createTicket }