// ❌ points the local variable "exports" at a NEW object; module.exports is still the old, empty one
exports = {
  add: (a, b) => a + b,
  multiply: (a, b) => a * b,
};
