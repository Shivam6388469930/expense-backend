import Account from "../models/account.js";

/**
 * ➕ Add Account
 */
export const addAccount = async (req, res) => {
  try {
    const { bankName, accountNumber, accountType, balance } = req.body;

    // validation
    if (!bankName || !accountNumber) {
      return res.status(400).json({ msg: "Required fields missing" });
    }

    const account = await Account.create({
      userId: req.user.id,
      bankName,
      accountNumber,
      accountType,
      balance,
    });

    res.status(201).json({
      msg: "Account created",
      account,
    });

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

/**
 * 📄 Get Accounts
 */
export const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({
      userId: req.user.id,
    });

    res.status(200).json(accounts);

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};