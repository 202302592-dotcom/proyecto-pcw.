import pg from  "pg"

export const pool = new pg.Pool ({
    user: "postgres",
    host: "localhost",
    password: "maradiaga",
    database: "pcw",
    port: "5432",
})