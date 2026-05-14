import { Request, Response } from "express";

import express from "express";

const router = express.Router();

import fundController from "../controllers/fundController";
const {
    addFund,
    getFunds,
    updateNAV
} = fundController;

router.post("/", addFund);

router.get("/", getFunds);

router.put("/:fundId/nav", updateNAV);

export default router;