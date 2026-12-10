import * as express from "express";
import { db } from "../db.ts";
import Utilities from "./Utilities.ts";
import { v7 as uuidv7 } from "uuid";

const ContactsController = {

    async create(req: express.Request, res: express.Response) {
        // # swagger.tags = ['Contacts']
        if (
            !req.body.Name ||
            !req.body.Email ||
            !req.body.PhoneNumber
        ) {
            return res.status(400).send({
                error: "Missing parameters (Name, Email, PhoneNumber), please review data"
            });
        }

        const newContact = {
            ContactID: uuidv7(),
            Name: req.body.Name,
            Email: req.body.Email,
            PhoneNumber: req.body.PhoneNumber,
        };

        const createdContact = await db.contacts.create(newContact);
        return res
            .location(`${Utilities.getBaseURL(req)}/contacts/${createdContact.ContactID}`)
            .send({"OK": "OK"})
            .status(201);
    },

    async getAll(req: express.Request, res: express.Response) {
        // # swagger.tags = ['Contacts']
        const contacts = await db.contacts.findAll();
        return res.status(200).send(
            contacts.map(({ ContactID, Name }) => ({ ContactID, Name }))
        );
    },

    async getByID(req: express.Request, res: express.Response) {
        // # swagger.tags = ['Contacts']
        const contact = await ContactsController.getContact(req, res);
        if (!contact) {
            return;
        }
        return res.status(200).send(contact);
    },

    async modifyByID(req: express.Request, res: express.Response) {
        // # swagger.tags = ['Contacts']
        const contactToBeModified = await ContactsController.getContact(req, res);
        if (!contactToBeModified) {
            return;
        }

        if (
            !req.body.Name ||
            !req.body.Email ||
            !req.body.PhoneNumber ||
            !req.body.Description
        ) {
            return res.status(400).send({
                error: "Missing parameters, please review data"
            });
        }

        /*
        contactToBeModified.Name = req.body.Name;
        contactToBeModified.Email = req.body.Email;
        contactToBeModified.PhoneNumber = req.body.PhoneNumber;
        */

        const modifiedContact = {
            Name: req.body.Name,
            Email: req.body.Email,
            Description: req.body.Description,
            PhoneNumber: req.body.PhoneNumber
        }

        await db.contacts.update(modifiedContact, { where: {ContactID: req.params.id}});
        
        return res
            .location(`${Utilities.getBaseURL(req)}/contacts/${contactToBeModified.ContactID}`)
            .status(201)
            .send(modifiedContact);
    },

    async deleteByID(req: express.Request, res: express.Response) {
        // # swagger.tags = ['Contacts']
        const contactToBeDeleted = await ContactsController.getContact(req, res);
        if (!contactToBeDeleted) {
            return;
        }

        await contactToBeDeleted.destroy();
        return res.status(204);
    },

    async getContact(req: express.Request, res: express.Response) {
        const contactID: string = req.params.id as string;
        const contact = await db.contacts.findByPk(contactID);

        if (!contact) {
            res.status(404).send({
                error: `Contact with this ID is not found: ${contactID}`
            });
            return null;
        }

        return contact;
    }
}

export default ContactsController;