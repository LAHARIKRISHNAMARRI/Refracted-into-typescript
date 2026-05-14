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
const investorModel_1 = __importDefault(require("../models/investorModel"));
const { fetchInvestorData, loginUser, logoutUser, calculateNAV } = investorModel_1.default;
const authManager_1 = __importDefault(require("../utility/authManager"));
const { signjwt, verifyjwt } = authManager_1.default;
// Login
const login = (req, res) => {
    const { email, password } = req.body;
    const user = loginUser(email, password);
    if (!user) {
        return res.status(401).json({
            message: "Invalid email or password",
        });
    }
    console.log(user);
    const token = signjwt({
        email: user.email,
        role: user.role,
    });
    return res.status(200).json({
        token,
    });
};
// Logout
const logout = (req, res) => {
    const { email, token } = req.body;
    logoutUser(email, token);
    return res.status(200).json({
        message: "User logged out successfully",
    });
};
// Get Investor
const getInvestor = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { mobile } = req.params;
    const investorProfile = yield fetchInvestorData(mobile);
    res.json(investorProfile);
});
// Check Investor Exists
const checkinverstorExists = (req, res) => {
    const { mobile } = req.params;
    const investorProfile = fetchInvestorData(mobile);
    if (investorProfile) {
        res.status(200).json(true);
    }
    else {
        res.status(404).json(false);
    }
};
// Investor Holdings
const InvestorHoldings = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { mobile } = req.params;
    const investorProfile = yield fetchInvestorData(mobile);
    if (investorProfile) {
        res.status(200).json({
            message: "Investor holdings fetched",
            investor: investorProfile,
        });
    }
    else {
        res.status(404).json({
            message: "Investor not found",
        });
    }
});
// Calculate NAV
const calculateNav = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { mobile } = req.params;
    const net_asset_value = yield calculateNAV(mobile);
    if (net_asset_value !== null) {
        res.status(200).json({
            mobile,
            NAV: net_asset_value,
        });
    }
    else {
        res.status(400).send("Invalid mobile number");
    }
});
exports.default = {
    getInvestor,
    checkinverstorExists,
    InvestorHoldings,
    calculateNav,
    login,
    logout,
};
