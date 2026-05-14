"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
const sipController_1 = __importDefault(require("../controllers/sipController"));
const { addSIP, getSIP, processSIPController, getTransactions } = sipController_1.default;
router.post("/", addSIP);
router.get("/:sipId", getSIP);
router.post("/:sipId/process", processSIPController);
router.get("/:sipId/transactions", getTransactions);
exports.default = router;
