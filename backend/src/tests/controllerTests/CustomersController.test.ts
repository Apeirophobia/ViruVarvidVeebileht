import { beforeEach, describe, expect, test, vi } from "vitest";
import type { Request, Response } from "express";

// Andmebaasi meetodite mockimine
const mocks = vi.hoisted(() => ({
    findAll: vi.fn(),
    findByPk: vi.fn(),
    create: vi.fn(),
    getBaseURL: vi.fn(),
    gimmePassword: vi.fn()
}));

// Andmebaasi mockimine
vi.mock("../../db.ts", () => ({
    db: {
        customers: {
            findAll: mocks.findAll,
            findByPk: mocks.findByPk,
            create: mocks.create
        }
    }
}));

// Abifunktsioonide mockimine
vi.mock("../../controllers/Utilities.ts", () => ({
    default: {
        getBaseURL: mocks.getBaseURL,
        gimmePassword: mocks.gimmePassword
    }
}));

import CustomersController from "../../controllers/CustomersController.ts";

// Testides kasutatavad kliendi andmed
const customerData = {
    FirstName: "Assar",
    LastName: "Gabrielsson",
    DisplayName: "VolvoCEO",
    Email: "volvo@ceo.com",
    Password: "volvopassword",
    PasswordConfirmation: "volvopassword"
};

const makeResponse = () => ({
    location: vi.fn().mockReturnThis(),
    sendStatus: vi.fn().mockReturnThis(),
    status: vi.fn().mockReturnThis(),
    send: vi.fn().mockReturnThis()
}) as unknown as Response;

describe("CustomersController", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mocks.getBaseURL.mockReturnValue("http://localhost:3000");
        mocks.gimmePassword.mockResolvedValue("hashed-password");
    });

    test("Return_AllCustomers_With200Status", async () => {
        // Seadistus
        const customers = [
            { CustomerID: "01a2321c-7d9b-7295-8fd5-c64aeaba98d4", FirstName: "Assar" },
            { CustomerID: "01a2321c-8caa-758e-bbe6-8f1e74bcacf7", FirstName: "Director" }
        ];
        mocks.findAll.mockResolvedValue(customers);
        const res = makeResponse();

        // Tegevus
        await CustomersController.getAll({} as Request, res);

        // Kontroll
        expect(mocks.findAll).toHaveBeenCalledOnce();
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.send).toHaveBeenCalledWith(customers);
    });

    test("Return_OneCustomerByID_With200Status", async () => {
        const customer = {
            CustomerID: "01a2321c-7d9b-7295-8fd5-c64aeaba98d4",
            FirstName: "Assar"
        };
        const req = { params: { id: customer.CustomerID } } as unknown as Request;
        const res = makeResponse();
        mocks.findByPk.mockResolvedValue(customer);

        await CustomersController.getByID(req, res);

        expect(mocks.findByPk).toHaveBeenCalledExactlyOnceWith(customer.CustomerID);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.send).toHaveBeenCalledWith(customer);
    });
});