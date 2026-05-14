"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const secret = "ahakjakhfkahfkahdfafa123";
// Generate JWT
function signjwt(payload) {
    try {
        const token = jsonwebtoken_1.default.sign(payload, secret, {
            expiresIn: "60m",
        });
        console.log("payload", payload);
        return token;
    }
    catch (err) {
        console.log(err);
        return null;
    }
}
// Verify JWT
function verifyjwt(token) {
    try {
        const payload = jsonwebtoken_1.default.verify(token, secret);
        return payload;
    }
    catch (err) {
        throw err;
    }
}
exports.default = {
    signjwt,
    verifyjwt,
};
