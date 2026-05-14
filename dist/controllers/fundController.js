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
const fundModel_1 = __importDefault(require("../models/fundModel"));
const { createFund, getAllFunds, updateFundNAV } = fundModel_1.default;
// Create Fund
const addFund = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { fund_name, amc_name, category, nav, } = req.body;
        const result = yield createFund(fund_name, amc_name, category, nav);
        res.status(201).json({
            message: "Fund added",
            result,
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});
// Get Funds
const getFunds = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const funds = yield getAllFunds();
        res.status(200).json(funds);
    }
    catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});
// Update NAV
const updateNAV = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { fundId } = req.params;
        const { nav } = req.body;
        const result = yield updateFundNAV(fundId, nav);
        res.status(200).json({
            message: "NAV updated",
            result,
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});
exports.default = {
    addFund,
    getFunds,
    updateNAV,
};
