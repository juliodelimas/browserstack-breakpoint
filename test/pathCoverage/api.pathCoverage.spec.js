const { expect } = require("chai");
const request = require("supertest");
const { spawn } = require("child_process");

const HOST = "127.0.0.1";
const PORT = 3001;
const BASE_URL = `http://${HOST}:${PORT}`;

const wait = (ms) => new Promise((resolve) => {
  setTimeout(resolve, ms);
});

const waitForServer = async ({ retries = 20, delayMs = 250 } = {}) => {
  for (let attempt = 0; attempt < retries; attempt += 1) {
    try {
      const response = await request(BASE_URL).get("/healthcheck");
      if (response.status === 200) {
        return;
      }
    } catch (_error) {
      // Server may still be booting; retry.
    }

    await wait(delayMs);
  }

  throw new Error("API did not become ready in time");
};

describe("Path coverage - E-commerce API", function pathCoverageSuite() {
  this.timeout(20000);

  let serverProcess;

  before(async () => {
    serverProcess = spawn("node", ["src/server.js"], {
      cwd: process.cwd(),
      env: { ...process.env, PORT: String(PORT) },
      stdio: "ignore",
    });

    await waitForServer();
  });

  after(async () => {
    if (!serverProcess || serverProcess.killed) {
      return;
    }

    serverProcess.kill("SIGTERM");
    await wait(300);
  });

  it("covers GET /healthcheck", async () => {
    const response = await request(BASE_URL)
      .get("/healthcheck");

    expect(response.status).to.equal(200);
    expect(response.body).to.deep.equal({ status: "ok" });
  });

  it("covers POST /register with valid README-style data", async () => {
    const uniqueSuffix = Date.now();
    const payload = {
      name: "David Brown",
      email: `david.${uniqueSuffix}@example.com`,
      password: "david123",
    };

    const response = await request(BASE_URL)
      .post("/register")
      .send(payload);

    expect(response.status).to.equal(201);
    expect(response.body).to.include({
      name: payload.name,
      email: payload.email,
    });
    expect(response.body).to.have.property("id");
  });

  it("covers POST /login with valid existing README credentials", async () => {
    const response = await request(BASE_URL)
      .post("/login")
      .send({
        email: "alice@example.com",
        password: "alice123",
      });

    expect(response.status).to.equal(200);
    expect(response.body).to.have.property("token").that.is.a("string");
  });

  it("covers POST /checkout (authenticated) with README sample cart", async () => {
    const loginResponse = await request(BASE_URL)
      .post("/login")
      .send({
        email: "alice@example.com",
        password: "alice123",
      });

    const token = loginResponse.body.token;

    const response = await request(BASE_URL)
      .post("/checkout")
      .set("Authorization", `Bearer ${token}`)
      .send({
        paymentMethod: "cash",
        items: [
          { productId: 1, quantity: 1 },
          { productId: 3, quantity: 2 },
        ],
      });

    expect(response.status).to.equal(200);
    expect(response.body).to.include({
      paymentMethod: "cash",
      subtotal: 1300,
      discount: 130,
      total: 1170,
    });
    expect(response.body.items).to.be.an("array").with.lengthOf(2);
  });
});
