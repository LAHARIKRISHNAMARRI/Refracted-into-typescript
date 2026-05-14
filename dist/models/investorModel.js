"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dbManager_1 = __importDefault(require("../utility/dbManager"));
// Investors
const investors = [
    {
        mobile: "6789543210",
        name: "LaharKrishna",
        email: "laharkrishna@gmail.com",
        portfolio: [
            { name: "irctc", price: 100, quantity: 10 },
            { name: "reliance", price: 100, quantity: 10 },
            { name: "infosys", price: 100, quantity: 10 },
            { name: "icici", price: 100, quantity: 10 }
        ]
    }
];
// Users
const users = [
    {
        mobile: "7702450142",
        email: "laharkrishna@gmail.com",
        password: "1234",
        role: "investor",
        token: "",
        loggedIn: false
    }
];
// Invalid Tokens
const invalidTokens = [];
// Company liabilities
const liabilities = 100000;
// LOGIN
const loginUser = (email, password) => {
    const userIndex = users.findIndex(user => user.email === email &&
        user.password === password);
    if (userIndex !== -1) {
        users[userIndex] = Object.assign(Object.assign({}, users[userIndex]), { loggedIn: true });
        return users[userIndex];
    }
    return null;
};
// LOGOUT
const logoutUser = (email, token) => {
    const userIndex = users.findIndex(user => user.email === email);
    if (userIndex !== -1) {
        users[userIndex] = Object.assign(Object.assign({}, users[userIndex]), { loggedIn: false });
        invalidTokens.push(token);
        return true;
    }
    return false;
};
// DATABASE FETCH
function fetchInvestorFromDB(mobile) {
    return __awaiter(this, void 0, void 0, function* () {
        return new Promise((resolve, reject) => {
            dbManager_1.default.get("SELECT * FROM investor WHERE investor_id = ?", [mobile], (err, row) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(row);
                }
            });
        });
    });
}
// MAIN FETCH FUNCTION
const fetchInvestorData = (mobile) => __awaiter(void 0, void 0, void 0, function* () {
    console.log(mobile);
    try {
        const data = yield fetchInvestorFromDB(mobile);
        console.log(data);
        return data;
    }
    catch (error) {
        console.error("Error fetching investor data:", error);
        throw error;
    }
});
// NAV CALCULATION
function calculateNAV(mobile) {
    return __awaiter(this, void 0, void 0, function* () {
        const investor = investors.find(inv => inv.mobile === mobile);
        if (!investor) {
            return null;
        }
        const portfolio = investor.portfolio;
        const totalAssets = portfolio.reduce((total, asset) => total + (asset.price * asset.quantity), 0);
        let netAssets = totalAssets - liabilities;
        netAssets = netAssets - 2000;
        return netAssets;
    });
}
function migrateAssets() {
    return __awaiter(this, void 0, void 0, function* () {
        const migratePromise = new Promise((resolve, reject) => {
            dbManager_1.default.serialize(() => {
                dbManager_1.default.run("BEGIN TRANSACTION");
                dbManager_1.default.run(`
                INSERT INTO portfolio(portfolio_id, investor_id)
                VALUES (301, 'INV001')
            `);
                dbManager_1.default.run(`
                INSERT INTO asset(
                id,
                name,
                qty,
                purchase_date,
                unit_value,
                portfolio_id
                )
                VALUES (
                2001,
                'Infosys Shares',
                10,
                '2024-01-01',
                1500,
                301
                )
            `);
                // Intentional FK failure
                dbManager_1.default.run(`
                INSERT INTO asset(
                id,
                name,
                qty,
                purchase_date,
                unit_value,
                portfolio_id
                )
                VALUES (
                2002,
                'Broken Asset',
                5,
                '2024-01-01',
                1000,
                9999
                )
            `, (err) => {
                    if (err) {
                        console.log("Error occurred");
                        console.log(err.message);
                        dbManager_1.default.run("ROLLBACK");
                    }
                    else {
                        dbManager_1.default.run("COMMIT");
                    }
                });
            });
        });
        try {
            yield migratePromise;
        }
        catch (err) {
            console.log(err);
        }
    });
}
;
exports.default = {
    fetchInvestorData,
    calculateNAV,
    loginUser,
    logoutUser,
    invalidTokens,
    users,
    investors
};
