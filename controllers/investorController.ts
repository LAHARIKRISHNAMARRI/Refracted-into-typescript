import { Request, Response } from "express";

import investorModel from "../models/investorModel";
const { fetchInvestorData, loginUser, logoutUser, calculateNAV } = investorModel;

import authManager from "../utility/authManager";
const { signjwt, verifyjwt } = authManager;

// Login

const login = (
  req: Request,
  res: Response
) => {
  const { email, password } = req.body;

  const user = loginUser(
    email,
    password
  );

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

const logout = (
  req: Request,
  res: Response
) => {
  const { email, token } = req.body;

  logoutUser(email, token);

  return res.status(200).json({
    message:
      "User logged out successfully",
  });
};

// Get Investor

const getInvestor = async (
  req: Request,
  res: Response
) => {
  const { mobile } = req.params;

  const investorProfile =
    await fetchInvestorData(mobile);

  res.json(investorProfile);
};

// Check Investor Exists

const checkinverstorExists = (
  req: Request,
  res: Response
) => {
  const { mobile } = req.params;

  const investorProfile =
    fetchInvestorData(mobile);

  if (investorProfile) {
    res.status(200).json(true);
  } else {
    res.status(404).json(false);
  }
};

// Investor Holdings

const InvestorHoldings = async (
  req: Request,
  res: Response
) => {
  const { mobile } = req.params;

  const investorProfile =
    await fetchInvestorData(mobile);

  if (investorProfile) {
    res.status(200).json({
      message:
        "Investor holdings fetched",
      investor: investorProfile,
    });
  } else {
    res.status(404).json({
      message: "Investor not found",
    });
  }
};

// Calculate NAV

const calculateNav = async (
  req: Request,
  res: Response
) => {
  const { mobile } = req.params;

  const net_asset_value =
    await calculateNAV(mobile);

  if (net_asset_value !== null) {
    res.status(200).json({
      mobile,
      NAV: net_asset_value,
    });
  } else {
    res.status(400).send(
      "Invalid mobile number"
    );
  }
};

export default {
  getInvestor,
  checkinverstorExists,
  InvestorHoldings,
  calculateNav,
  login,
  logout,
};