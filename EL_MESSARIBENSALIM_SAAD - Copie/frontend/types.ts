
interface User {
    username: string;
    password: string;
}

interface AuthenticatedUser {
    username: string;
    token: string;
}

type MaybeAuthenticatedUser = AuthenticatedUser | undefined;

interface TicketContext {
    loginUser: (user: User) => Promise<void>;
    authenticatedUser: MaybeAuthenticatedUser;
    clearUser: () => void,
    addTicket: (newTicket: NewTicket) => Promise<void>,
    ticket: Ticket | undefined
}

interface Ticket {
    id: number;
    title: string;
    description: string;
    nameUser: string;
    dateCreation:string
}

interface NewTicket {
    title: string;
    description: string;
}

export type { User, AuthenticatedUser, MaybeAuthenticatedUser, TicketContext, Ticket, NewTicket }