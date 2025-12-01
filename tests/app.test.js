const request = require("supertest");
const app = require("../src/app");

test("GET / returns Hello World", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain("Hello World");
});

test("GET /about returns info", async () => {
    const res = await request(app).get("/about");
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain("sample Node.js web application");
});
