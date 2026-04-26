import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AddItem() {
  const navigate = useNavigate();

  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("");
  const [itemQuantity, setItemQuantity] = useState("");
  const [discountPercentage, setDiscountPercentage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const itemData = {
      itemName,
      itemPrice: Number(itemPrice),
      itemQuantity: Number(itemQuantity),
      discountPercentage: Number(discountPercentage),
    };

    try {
      await API.post("/", itemData);
      alert("Item added successfully");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Item add failed");
    }
  };

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h2>Add Item Page</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Item Name"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="number"
          placeholder="Item Price"
          value={itemPrice}
          onChange={(e) => setItemPrice(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="number"
          placeholder="Item Quantity"
          value={itemQuantity}
          onChange={(e) => setItemQuantity(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="number"
          placeholder="Discount Percentage"
          value={discountPercentage}
          onChange={(e) => setDiscountPercentage(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">Add Item</button>
      </form>
    </div>
  );
}

export default AddItem;