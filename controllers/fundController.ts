import { Request, Response } from "express";

import fundModel from "../models/fundModel";
const { createFund, getAllFunds, updateFundNAV } = fundModel;

// Create Fund

const addFund = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      fund_name,
      amc_name,
      category,
      nav,
    } = req.body;

    const result = await createFund(
      fund_name,
      amc_name,
      category,
      nav
    );

    res.status(201).json({
      message: "Fund added",
      result,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Funds

const getFunds = async (
  req: Request,
  res: Response
) => {
  try {
    const funds = await getAllFunds();

    res.status(200).json(funds);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update NAV

const updateNAV = async (
  req: Request,
  res: Response
) => {
  try {
    const { fundId } = req.params;

    const { nav } = req.body;

    const result = await updateFundNAV(
      fundId,
      nav
    );

    res.status(200).json({
      message: "NAV updated",
      result,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export default {
  addFund,
  getFunds,
  updateNAV,
};