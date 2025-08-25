import { Router } from "express";

import { authorize } from "../utils/auths";
import { NewTicket } from "../types";
import { createTicket } from "../services/tickets";

const router = Router();


router.post("/", authorize, (req, res) => {
    const body: unknown = req.body;
    if (
        !body ||
        typeof body !== "object" ||
        !("title" in body) ||
        !("description" in body) ||
        typeof body.title !== "string" ||
        typeof body.description !== "string" ||
        !body.title.trim() ||
        !body.description.trim() ||
        !("user" in req) ||
        typeof req.user !== "object" ||
        !req.user ||
        !("username" in req.user) ||
        typeof req.user.username !== "string"
    ) {
        return res.sendStatus(400);
    }

    const { title, description } = body as NewTicket;

    const addedTicket = createTicket({ title, description }, req.user.username);
    if (!addedTicket) {
        return res.json({
            id: -1,
            title: "error",
            description: "error",
            nameUser: "error"
        });
    }

    return res.json(addedTicket);
});



export default router;