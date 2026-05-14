import sqlite3 from "sqlite3";

const sqlite = sqlite3.verbose();

const db = new sqlite.Database(
  "C:\\Users\\marri\\Downloads\\Portofolio-db\\PORTOFOLIO.db",
  (error: Error | null) => {
    if (error) {
      console.log(error.message);
    } else {
      console.log("Database connected");

      db.all(
        "SELECT * FROM investor",
        [],
        (err: Error | null, rows: any[]) => {
          if (err) {
            console.log(err.message);
          } else {
            console.log(rows);
          }
        }
      );
    }
  }
);

export default db;