import { Outlet } from "react-router-dom";
import Footer from "../Footer";
import Header from "../Header";
import NavBar from "../NavBar";
import "./App.css";
import {
  AuthenticatedUser,
  MaybeAuthenticatedUser,
  NewTicket,
  Ticket,
  TicketContext,
  User,
} from "../../../types";
import { useEffect, useState } from "react";
import {
  clearAuthenticatedUser,
  getAuthenticatedUser,
  storeAuthenticatedUser,
} from "../../utils/session";

function App() {
  const [authenticatedUser, setAuthenticatedUser] =
    useState<MaybeAuthenticatedUser>(undefined);

  const [ticket, setTicket] = useState<Ticket | undefined>(undefined);

  useEffect(() => {
    const authenticatedUser = getAuthenticatedUser();
    if (authenticatedUser) {
      setAuthenticatedUser(authenticatedUser);
    }
  }, []);

  const loginUser = async (user: User) => {
    try {
      const options = {
        method: "POST",
        body: JSON.stringify(user),
        headers: {
          "Content-Type": "application/json",
        },
      };

      const response = await fetch("/api/auths/login", options);

      if (!response.ok)
        throw new Error(
          `fetch error : ${response.status} : ${response.statusText}`
        );

      const authenticatedUser: AuthenticatedUser = await response.json();
      console.log("authenticatedUser: ", authenticatedUser);

      setAuthenticatedUser(authenticatedUser);
      storeAuthenticatedUser(authenticatedUser);
    } catch (err) {
      console.error("loginUser::error: ", err);
      throw err;
    }
  };

  const addTicket = async (newTicket: NewTicket) => {
    try {
      if (!authenticatedUser) {
        throw new Error("You must be authenticated !");
      }
      const options = {
        method: "POST",
        body: JSON.stringify(newTicket),
        headers: {
          "Content-Type": "application/json",
          Authorization: authenticatedUser.token,
        },
      };

      const response = await fetch("http://localhost:3000/tickets", options);

      if (!response.ok)
        throw new Error(
          `fetch error : ${response.status} : ${response.statusText}`
        );

      const createdTicket = await response.json();

      setTicket(createdTicket);
    } catch (err) {
      console.error("AddPizzaPage::error: ", err);
    }
  };

  const clearUser = () => {
    clearAuthenticatedUser();
    setAuthenticatedUser(undefined);
    setTicket(undefined);
  };

  const fullTicketContext: TicketContext = {
    loginUser,
    authenticatedUser,
    clearUser,
    addTicket,
    ticket,
  };


  return (
    <>
      <Header>
        <NavBar />
      </Header>
      <Outlet context={fullTicketContext} />
      <Footer />
    </>
  );
}

export default App;
