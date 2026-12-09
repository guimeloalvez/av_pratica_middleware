import Knex from "knex";
import "dotenv/config";

export const knex = Knex({
  client: "pg",
  connection: {
    host : 'localhost',
    port : 5433,
    user : 'postgres',
    password : 'senai',
    database : 'av_pratica_middleware'
  }
});
