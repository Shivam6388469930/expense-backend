
import { detectCategory } from "../utils/detect.js";
import Expense from "../models/expense.js";
import Account from "../models/account.js";

// AUTO SMS SAVE
// export const addExpenseAuto = async (req, res) => {
//   try {
//     const { amount, type, note, transactionId } = req.body;

//     // ❗ prevent duplicate
//     const exists = await Expense.findOne({ transactionId });
//     if (exists) return res.json({ msg: "Duplicate ignored" });

//     // get user accounts
//     const accounts = await Account.find({ userId: req.user.id });

//     // detect account
//     let accountId = null;
//     for (let acc of accounts) {
//       if (
//         note.includes(acc.bankName) ||
//         note.includes(acc.maskedAccountNumber?.slice(-4))
//       ) {
//         accountId = acc._id;
//         break;
//       }
//     }

//     // detect category
//     const [category, confidence] = detectCategory(note);

//     const expense = await Expense.create({
//       userId: req.user.id,
//       accountId,
//       amount,
//       type,
//       category,
//       note,
//       transactionId,
//       source: "sms",
//       aiConfidence: confidence,
//     });

//     res.json(expense);
//   } catch (err) {
//     res.status(500).json({ msg: err.message });
//   }
// };

export const addExpenseAuto = async (req, res) => {
try {
const { amount, type, note, transactionId, merchant } = req.body;

```
// ✅ FIX: user-wise duplicate
const exists = await Expense.findOne({
  transactionId,
  userId: req.user.id,
});

if (exists) return res.json({ msg: "Duplicate ignored" });

const [category, confidence] = detectCategory(note);

const expense = await Expense.create({
  userId: req.user.id,
  amount,
  type,
  category,
  note,
  merchant, // ✅ FIXED
  transactionId,
  source: "sms",
  aiConfidence: confidence,
});

res.json(expense);
```

} catch (err) {
res.status(500).json({ msg: err.message });
}
};


// GET ALL
export const getExpenses = async (req, res) => {
  const data = await Expense.find({ userId: req.user.id })
    .populate("accountId", "bankName maskedAccountNumber")
    .sort({ date: -1 });

  res.json(data);
};

// ACCOUNT WISE
export const getByAccount = async (req, res) => {
  const data = await Expense.find({
    userId: req.user.id,
    accountId: req.params.accountId,
  });

  res.json(data);
};