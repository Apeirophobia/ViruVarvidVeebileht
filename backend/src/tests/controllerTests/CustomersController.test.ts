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

    test("Return_CreatedCustomer_With201Status", async () => {
        mocks.create.mockImplementation((customer) => Promise.resolve(customer));
        const req = {
            protocol: "http",
            get: vi.fn(() => "localhost:3000"),
            body: customerData
        } as unknown as Request;
        const res = makeResponse();

        await CustomersController.create(req, res);

        expect(mocks.gimmePassword).toHaveBeenCalledExactlyOnceWith(customerData.Password);
        expect(mocks.create).toHaveBeenCalledOnce();
        const createdCustomer = mocks.create.mock.calls[0][0];
        expect(mocks.create).toHaveBeenCalledWith(
            expect.objectContaining({
                FirstName: customerData.FirstName,
                LastName: customerData.LastName,
                DisplayName: customerData.DisplayName,
                Email: customerData.Email,
                PasswordHash: "hashed-password",
                UserStatus: "unverified"
            })
        );
        expect(res.location).toHaveBeenCalledWith(
            `http://localhost:3000/customers/${createdCustomer.CustomerID}`
        );
        expect(res.sendStatus).toHaveBeenCalledWith(201);
    });

    test("Return_ModifiedByID_With201Status", async () => {
        const customer = {
            CustomerID: "01a2321c-7d9b-7295-8fd5-c64aeaba98d4",
            FirstName: "Old",
            LastName: "Name",
            DisplayName: "OldName",
            Email: "old@example.com",
            save: vi.fn().mockResolvedValue(undefined)
        };
        const req = {
            protocol: "http",
            get: vi.fn(() => "localhost:3000"),
            params: { id: customer.CustomerID },
            body: {
                FirstName: "New",
                LastName: "Name",
                DisplayName: "NewName",
                Email: "new@example.com"
            }
        } as unknown as Request;
        const res = makeResponse();
        mocks.findByPk.mockResolvedValue(customer);

        await CustomersController.modifyByID(req, res);

        expect(mocks.findByPk).toHaveBeenCalledExactlyOnceWith(customer.CustomerID);
        expect(customer).toMatchObject(req.body);
        expect(customer.save).toHaveBeenCalledOnce();
        expect(res.location).toHaveBeenCalledWith(
            `http://localhost:3000/customers/${customer.CustomerID}`
        );
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.send).toHaveBeenCalledWith(customer);
    });

    test("Return_NoContentOnDelete__With204Status", async () => {
        const customer = {
            CustomerID: "01a2321c-7d9b-7295-8fd5-c64aeaba98d4",
            destroy: vi.fn().mockResolvedValue(undefined)
        };
        const req = { params: { id: customer.CustomerID } } as unknown as Request;
        const res = makeResponse();
        mocks.findByPk.mockResolvedValue(customer);

        await CustomersController.deleteByID(req, res);

        expect(mocks.findByPk).toHaveBeenCalledExactlyOnceWith(customer.CustomerID);
        expect(customer.destroy).toHaveBeenCalledOnce();
        expect(res.status).toHaveBeenCalledWith(204);
        expect(res.send).toHaveBeenCalledWith({ message: "No content" });
    });

    test("Return_MissingParametersOnCreate_With400Status", async () => {
        const req = {
            body: { FirstName: customerData.FirstName }
        } as unknown as Request;
        const res = makeResponse();

        await CustomersController.create(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.send).toHaveBeenCalledWith(
            expect.objectContaining({
                error: expect.stringContaining("Missing parameters")
            })
        );
        expect(mocks.gimmePassword).not.toHaveBeenCalled();
        expect(mocks.create).not.toHaveBeenCalled();
    });

    test("Return_PasswordMismatchOnCreate_With406Status", async () => {
        const req = {
            body: { ...customerData, PasswordConfirmation: "different-password" }
        } as unknown as Request;
        const res = makeResponse();

        await CustomersController.create(req, res);

        expect(res.status).toHaveBeenCalledWith(406);
        expect(res.send).toHaveBeenCalledWith({
            error: "Passwords do not match, please check your info."
        });
        expect(mocks.gimmePassword).not.toHaveBeenCalled();
        expect(mocks.create).not.toHaveBeenCalled();
    });

    test("Return_NotFoundOnGetByID_With404Status", async () => {
        const missingID = "01a2321c-9a60-714c-80fd-c446a627c637";
        const req = { params: { id: missingID } } as unknown as Request;
        const res = makeResponse();
        mocks.findByPk.mockResolvedValue(null);

        await CustomersController.getByID(req, res);

        expect(mocks.findByPk).toHaveBeenCalledExactlyOnceWith(missingID);
        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.send).toHaveBeenCalledWith({
            error: `Customer with ID ${missingID} not found`
        });
    });
});


/*                          oooo$$$$$$$$$$$$oooo
                      oo$$$$$$$$$$$$$$$$$$$$$$$$o
                   oo$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$o         o$   $$ o$
   o $ oo        o$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$o       $$ $$ $$o$
oo $ $ "$      o$$$$$$$$$    $$$$$$$$$$$$$    $$$$$$$$$o       $$$o$$o$
"$$$$$$o$     o$$$$$$$$$      $$$$$$$$$$$      $$$$$$$$$$o    $$$$$$$$
  $$$$$$$    $$$$$$$$$$$      $$$$$$$$$$$      $$$$$$$$$$$$$$$$$$$$$$$
  $$$$$$$$$$$$$$$$$$$$$$$    $$$$$$$$$$$$$    $$$$$$$$$$$$$$  """$$$
   "$$$""""$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$     "$$$
    $$$   o$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$     "$$$o
   o$$"   $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$       $$$o
   $$$    $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$" "$$$$$$ooooo$$$$o
  o$$$oooo$$$$$  $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$   o$$$$$$$$$$$$$$$$$
  $$$$$$$$"$$$$   $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$     $$$$""""""""
 """"       $$$$    "$$$$$$$$$$$$$$$$$$$$$$$$$$$$"      o$$$
            "$$$o     """$$$$$$$$$$$$$$$$$$"$$"         $$$
              $$$o          "$$""$$$$$$""""           o$$$
               $$$$o                 oo             o$$$"
                "$$$$o      o$$$$$$o"$$$$o        o$$$$
                  "$$$$$oo     ""$$$$o$$$$$o   o$$$$""
                     ""$$$$$oooo  "$$$o$$$$$$$$$"""
                        ""$$$$$$$oo $$$$$$$$$$
                                """"$$$$$$$$$$$
                                    $$$$$$$$$$$$
                                     $$$$$$$$$$"
                                      "$$$""""*/