"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dbManager_1 = __importDefault(require("../utility/dbManager"));
// Add Fund
const createFund = (fund_name, amc_name, category, nav) => {
    return new Promise((resolve, reject) => {
        dbManager_1.default.run(`
            INSERT INTO funds
            (
                fund_name,
                amc_name,
                category,
                nav
            )
            VALUES (?, ?, ?, ?)
            `, [fund_name, amc_name, category, nav], function (err) {
            if (err) {
                reject(err);
            }
            else {
                resolve({
                    fund_id: this.lastID
                });
            }
        });
    });
};
// Get All Funds
const getAllFunds = () => {
    return new Promise((resolve, reject) => {
        dbManager_1.default.all(`SELECT * FROM funds`, [], (err, rows) => {
            if (err) {
                reject(err);
            }
            else {
                resolve(rows);
            }
        });
    });
};
// Update NAV
const updateFundNAV = (fundId, nav) => {
    return new Promise((resolve, reject) => {
        dbManager_1.default.run(`
            UPDATE funds
            SET nav = ?
            WHERE fund_id = ?
            `, [nav, fundId], function (err) {
            if (err) {
                reject(err);
            }
            else {
                resolve({
                    updated: this.changes
                });
            }
        });
    });
};
exports.default = {
    createFund,
    getAllFunds,
    updateFundNAV
};
