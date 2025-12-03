import { MySqlRepositoryFactory } from "./db/MySqlRepositoryFactory";
import { PostgresRepositoryFactory } from "./db/PostgresRepositoryFactory";
import { RepositoryFactory } from "./db/RepositoryFactory";
import { ServiceLayer } from "./service/ServiceLayer";

// Escolhe o tipo de banco via variável de ambiente ou default
const dbType = process.env.DB_TYPE || "postgres"; // "mysql" ou "postgres" DB_TYPE=mysql npm start


let factory: RepositoryFactory;

if (dbType === "mysql") {
    console.log("Iniciando aplicação com MySQL...");
    factory = new MySqlRepositoryFactory();
} else {
    console.log("Iniciando aplicação com Postgres...");
    factory = new PostgresRepositoryFactory();
}

const service = new ServiceLayer(factory);

async function main() {
    await service.exampleUseCase();
}

main().catch((err) => {
    console.error("Erro na aplicação:", err);
});
