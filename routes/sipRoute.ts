import { Request, Response } from "express";

import express from "express";

const router = express.Router();

import sipController from "../controllers/sipController";
const {
    addSIP,
    getSIP,
    processSIPController,
    getTransactions
} = sipController;

router.post("/", addSIP);

router.get("/:sipId", getSIP);

router.post(
    "/:sipId/process",
    processSIPController
);

router.get(
    "/:sipId/transactions",
    getTransactions
);

export default router;