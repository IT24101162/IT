const Item = require("../models/Item");

// CREATE
const createItem = async (req, res) => {
  try {
    const { itemName, itemPrice, itemQuantity, discountPercentage } = req.body;

    const newItem = new Item({
      itemName,
      itemPrice,
      itemQuantity,
      discountPercentage,
    });

    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// READ ALL
const getItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createItem,
  getItems,
};