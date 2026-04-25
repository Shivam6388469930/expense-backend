export const detectCategory = (text) => {
  text = text.toLowerCase();

  if (text.includes("swiggy") || text.includes("zomato")) return ["food", 0.9];
  if (text.includes("amazon") || text.includes("flipkart")) return ["shopping", 0.85];
  if (text.includes("uber") || text.includes("ola")) return ["travel", 0.8];
  if (text.includes("salary")) return ["salary", 0.95];

  return ["other", 0.5];
};