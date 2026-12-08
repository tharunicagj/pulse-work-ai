import request from "supertest";
import bcrypt from "bcrypt";
import app from "../app.js";
import Tenant from "../model/Tenant.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

// Runs before all tests
beforeAll(async () => {
    await connectTestDB();
});

// Runs before each test
beforeEach(async () => {

    await clearTestDB();

    // Create admin
    const hashedPassword = await bcrypt.hash("admin123", 10);

    await Tenant.create({
        name: "Test Admin",
        email: "admin@gmail.com",
        phone: "9876543210",
        password: hashedPassword,
        role: "admin"
    });

    // Admin login
    const login = await request(app)
        .post("/api/tenants/login")
        .send({
            email: "admin@gmail.com",
            password: "admin123"
        });

    console.log("LOGIN STATUS:", login.statusCode);
    console.log("LOGIN RESPONSE:", login.body);

    expect(login.statusCode).toBe(200);

    adminToken = login.body.token;
});

// Runs after all tests
afterAll(async () => {
    await closeTestDB();
});

let adminToken;
let propertyId;

// Property data
const newProperty = {
    title: "Luxury Apartment",
    location: "Coimbatore",
    rent: 30000,
    propertyType: "Apartment",
    status: "Available"
};

describe("Property API Testing", () => {

    // Test 1: GET properties
    test("GET properties", async () => {

        const response = await request(app)
            .get("/api/properties")
            .set("Authorization", `Bearer ${adminToken}`);

        expect(response.statusCode).toBe(200);
    });

    // Test 2: POST property
    test("POST property", async () => {

        const response = await request(app)
            .post("/api/properties")
            .set("Authorization", `Bearer ${adminToken}`)
            .field("title", newProperty.title)
            .field("location", newProperty.location)
            .field("rent", String(newProperty.rent))
            .field("propertyType", newProperty.propertyType)
            .field("status", newProperty.status);

        console.log("POST STATUS:", response.statusCode);
        console.log("POST RESPONSE:", response.body);

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Property added successfully");
    });

    // Test 3: GET property by ID
    test("GET property by ID", async () => {

        const response = await request(app)
            .post("/api/properties")
            .set("Authorization", `Bearer ${adminToken}`)
            .field("title", newProperty.title)
            .field("location", newProperty.location)
            .field("rent", String(newProperty.rent))
            .field("propertyType", newProperty.propertyType)
            .field("status", newProperty.status);

        console.log("GET BY ID - CREATE STATUS:", response.statusCode);
        console.log("GET BY ID - CREATE RESPONSE:", response.body);

        expect(response.statusCode).toBe(201);

        propertyId = response.body.property._id;

        const result = await request(app)
            .get(`/api/properties/${propertyId}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(result.statusCode).toBe(200);
    });

    // Test 4: PUT update property
    test("PUT update property", async () => {

        const response = await request(app)
            .post("/api/properties")
            .set("Authorization", `Bearer ${adminToken}`)
            .field("title", newProperty.title)
            .field("location", newProperty.location)
            .field("rent", String(newProperty.rent))
            .field("propertyType", newProperty.propertyType)
            .field("status", newProperty.status);

        console.log("PUT - CREATE STATUS:", response.statusCode);
        console.log("PUT - CREATE RESPONSE:", response.body);

        expect(response.statusCode).toBe(201);

        propertyId = response.body.property._id;

        const updatedProperty = {
            title: "Updated Apartment",
            location: "Chennai",
            rent: 35000,
            propertyType: "Apartment",
            status: "Available"
        };

        const result = await request(app)
            .put(`/api/properties/${propertyId}`)
            .set("Authorization", `Bearer ${adminToken}`)
            .field("title", updatedProperty.title)
            .field("location", updatedProperty.location)
            .field("rent", String(updatedProperty.rent))
            .field("propertyType", updatedProperty.propertyType)
            .field("status", updatedProperty.status);

        expect(result.statusCode).toBe(200);
        expect(result.body.message).toBe("Property updated successfully");
    });

    // Test 5: DELETE property
    test("DELETE property", async () => {

        const response = await request(app)
            .post("/api/properties")
            .set("Authorization", `Bearer ${adminToken}`)
            .field("title", newProperty.title)
            .field("location", newProperty.location)
            .field("rent", String(newProperty.rent))
            .field("propertyType", newProperty.propertyType)
            .field("status", newProperty.status);

        console.log("DELETE - CREATE STATUS:", response.statusCode);
        console.log("DELETE - CREATE RESPONSE:", response.body);

        expect(response.statusCode).toBe(201);

        propertyId = response.body.property._id;

        const result = await request(app)
            .delete(`/api/properties/${propertyId}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(result.statusCode).toBe(200);
        expect(result.body.message).toBe("Property deleted successfully");
    });

    // Test 6: Property not found
    test("GET property not found", async () => {

        const response = await request(app)
            .get("/api/properties/507f1f77bcf86cd799439011")
            .set("Authorization", `Bearer ${adminToken}`);

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Property not found");
    });

    // Test 7: Unauthorized access
    test("GET properties without token", async () => {

        const response = await request(app)
            .get("/api/properties");

        expect(response.statusCode).toBe(401);
    });

});