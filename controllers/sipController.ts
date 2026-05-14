import { Request, Response } from "express";

import sipModel from "../models/sipModel";
const { createSIP, getSIPById, processSIP, getSIPTransactions } = sipModel;

// Create SIP

const addSIP = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      portfolio_id,
      fund_id,
      sip_amount,
      sip_date,
    } = req.body;

    const result = await createSIP(
      portfolio_id,
      fund_id,
      sip_amount,
      sip_date
    );

    res.status(201).json({
      message: "SIP created",
      result,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get SIP

const getSIP = async (
  req: Request,
  res: Response
) => {
  try {
    const { sipId } = req.params;

    const sip =
      await getSIPById(sipId);

    res.status(200).json(sip);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Process SIP

const processSIPController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const { sipId } = req.params;

      const result =
        await processSIP(sipId);

      res.status(200).json(result);
    } catch (error: any) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

// Transactions

const getTransactions =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const { sipId } = req.params;

      const transactions =
        await getSIPTransactions(
          sipId
        );

      res.status(200).json(
        transactions
      );
    } catch (error: any) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

export default {
  addSIP,
  getSIP,
  processSIPController,
  getTransactions,
};