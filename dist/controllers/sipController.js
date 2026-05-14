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
const sipModel_1 = __importDefault(require("../models/sipModel"));
const { createSIP, getSIPById, processSIP, getSIPTransactions } = sipModel_1.default;
// Create SIP
const addSIP = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { portfolio_id, fund_id, sip_amount, sip_date, } = req.body;
        const result = yield createSIP(portfolio_id, fund_id, sip_amount, sip_date);
        res.status(201).json({
            message: "SIP created",
            result,
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});
// Get SIP
const getSIP = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { sipId } = req.params;
        const sip = yield getSIPById(sipId);
        res.status(200).json(sip);
    }
    catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});
// Process SIP
const processSIPController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { sipId } = req.params;
        const result = yield processSIP(sipId);
        res.status(200).json(result);
    }
    catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});
// Transactions
const getTransactions = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { sipId } = req.params;
        const transactions = yield getSIPTransactions(sipId);
        res.status(200).json(transactions);
    }
    catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});
exports.default = {
    addSIP,
    getSIP,
    processSIPController,
    getTransactions,
};
