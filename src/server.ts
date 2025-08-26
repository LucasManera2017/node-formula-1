import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*"
});

const teams = [
  { id: 1, name: "ferrari", base: "Maranello" },
  { id: 2, name: "mercedes", base: "Brackley" },
  { id: 3, name: "red bull", base: "Milton Keynes" }
]

const drivers = [
  { id: 1, name: "Lewis Hamilton", team: "Mercedes" },
  { id: 2, name: "Max Verstappen", team: "Red Bull Racing" },
  { id: 3, name: "Charles Leclerc", team: "Ferrari" },
  { id: 4, name: "Sergio Perez", team: "Red Bull Racing" },
  { id: 5, name: "Lando Norris", team: "McLaren" }
];

server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);

  return { teams };
});

server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);

  return { drivers };
});

interface DriverParams {
  id: string;
}

server.get<{Params: DriverParams}>("/drivers/:id", async (request, response) => {
  const id = parseInt(request.params.id);
  const driver = drivers.find( driver => driver.id === id);

  if(!driver) {
    response.type("application/json").code(404);
    return { error: "Driver not found" };
  }

  response.type("application/json").code(200);
  return { driver };
})

server.listen({ port: 3333 }, () => {
  console.log("Server is running on http://localhost:3333");
})