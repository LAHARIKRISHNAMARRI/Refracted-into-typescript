"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sqlite3_1 = __importDefault(require("sqlite3"));
const sqlite = sqlite3_1.default.verbose();
const db = new sqlite.Database("C:\\Users\\marri\\Downloads\\Portofolio-db\\PORTOFOLIO.db", (error) => {
    if (error) {
        console.log(error.message);
    }
    else {
        console.log("Database connected");
        db.all("SELECT * FROM investor", [], (err, rows) => {
            if (err) {
                console.log(err.message);
            }
            else {
                console.log(rows);
            }
        });
    }
});
exports.default = db;
