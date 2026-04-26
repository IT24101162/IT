const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: true,
  },
  itemPrice: {
    type: Number,
    required: true,
  },
  itemQuantity: {
    type: Number,
    required: true,
  },
  discountPercentage: {
    type: Number,
    required: true,
    default: 0,
  },
});

module.exports = mongoose.model("Item", itemSchema);