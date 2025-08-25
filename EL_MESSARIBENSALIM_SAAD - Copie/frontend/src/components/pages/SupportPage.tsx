import { useState, SyntheticEvent } from "react";
import { useOutletContext } from "react-router-dom";
import { TicketContext } from "../../../types";


const SupportPage = () => {
    const { addTicket, ticket, authenticatedUser }: TicketContext = useOutletContext();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = async (e: SyntheticEvent) => {
        e.preventDefault();
        try {
            await addTicket({ title, description });
            setTitle("");
            setDescription("");
        } catch (err) {
            console.error("Add Ticket::error: ", err);
        }

    };

    const handleTitleChange = (e: SyntheticEvent) => {
        const titleInput = e.target as HTMLInputElement;
        console.log("change in titleInput:", titleInput.value);
        setTitle(titleInput.value);
    };

    const handleDescriptionChange = (e: SyntheticEvent) => {
        const descriptionInput = e.target as HTMLInputElement;
        console.log("change in descriptionInput:", descriptionInput.value);
        setDescription(descriptionInput.value);
    };

    if (!authenticatedUser) {
        return <p>You need to be logged in to create a ticket </p>
    }

    return (
        <div>
            <h1>Support</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="ticket">Title</label>
                <input
                    value={title}
                    type="text"
                    id="title"
                    name="title"
                    onChange={handleTitleChange}
                    required
                />
                <label htmlFor="description">Description</label>
                <input
                    value={description}
                    type="text"
                    id="description"
                    name="description"
                    onChange={handleDescriptionChange}
                    required
                />
                <button type="submit">Ajouter</button>
            </form>


            {ticket && ticket.id !== -1 ? <ul> <p>Ticket created successfully with : </p> <br />
                <li>  ID :{ticket.id}  </li>
                <li> Title : {ticket.title} </li>
                <li> Description : {ticket.description} </li>
                <li> Creator : {ticket.nameUser} </li>
                <li> Created at : {ticket.dateCreation} </li>
            </ul> : ""}

            {ticket && ticket.id === -1 ? <p style={{ color: "red" }}>Another ticket exists with the same name </p>
                : ""}

        </div>
    );
};

export default SupportPage;