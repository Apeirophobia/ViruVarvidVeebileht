import * as express from "express";
import { db } from "../db.ts"
import Utilities from "./Utilities.ts";
import { v7 as uuidv7 } from "uuid";

const allowedStatuses = ["new", "contacted", "agreed", "done", "cancelled"];

const OrdersController = {

    async create (req: express.Request, res: express.Response) {
        console.log(req.body);

        if (!req.body.Description) {
            return res.status(400).send({error: "Missing parameters, please review data"});
        }
        if (req.body.Status && !allowedStatuses.includes(req.body.Status)) {
            return res.status(400).send({error: "Invalid status, please review data"});
        }

        const newOrder = {
            OrderID: uuidv7(),
            Description: req.body.Description,
            Status: req.body.Status || "new",
            Price: req.body.Price,
        }

        const createdOrder = await db.orders.create(newOrder);

        return res
        .location(`${Utilities.getBaseURL(req)}/orders/${createdOrder.OrderID}`)
        .status(201)
        .send(createdOrder);
    },

    async getAll(req: express.Request, res: express.Response) {
        const orders = await db.orders.findAll();
        return res.status(200).send(orders);
    },

    async getByID(req: express.Request, res: express.Response) {
        const order = await OrdersController.getOrder(req, res);

        if (!order) {
            return;
        }
        return res.status(200).send(order);
    },

    async modifyByID(req: express.Request, res: express.Response) {
        const orderToBeModified = await OrdersController.getOrder(req, res);

        if (!orderToBeModified) {
            return;
        }
        if (!req.body.Description || !req.body.Status) {
            return res.status(400).send({error: "Missing parameters, please review data"});
        }
        if (!allowedStatuses.includes(req.body.Status)) {
            return res.status(400).send({error: "Invalid status, please review data"});
        }

        orderToBeModified.Description = req.body.Description;
        orderToBeModified.Status = req.body.Status;
        orderToBeModified.Price = req.body.Price;

        await orderToBeModified.save();
        return res
        .location(`${Utilities.getBaseURL(req)}/orders/${orderToBeModified.OrderID}`)
        .status(201)
        .send(orderToBeModified);
    },

    async deleteByID(req: express.Request, res: express.Response) {
        const orderToBeDeleted = await OrdersController.getOrder(req, res);

        if (!orderToBeDeleted) {
            return;
        }

        await orderToBeDeleted.destroy();
        return res.status(204).send();
    },

    async getOrder(req: express.Request, res: express.Response) {
        const orderID: string = req.params.id as string;
        const order = await db.orders.findByPk(orderID);

        if (!order) {
            res.status(404).send({error: `Order with ID ${orderID} not found`});
            return null;
        }
        return order;
    }
}

export default OrdersController;