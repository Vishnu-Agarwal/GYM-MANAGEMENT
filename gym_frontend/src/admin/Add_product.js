import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Add_product = () => {
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [warranty, setWarranty] = useState("");
  const [guarantee, setGuarantee] = useState("");
  const [quantity, setQuantity] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [loading, setLoading] = useState(false);

  const categories = [
    "Cardio Equipment",
    "Strength Training Equipment",
    "Free Weights",
    "Weight Machines",
    "Functional Training Gear",
    "Accessories",
    "Apparel/Footwear",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!productName.trim()) return alert("Please enter product name");
    if (!category) return alert("Please select a category");
    if (quantity && Number.isNaN(Number(quantity))) {
      return alert("Quantity must be a number");
    }

    setLoading(true);
    try {
      const payload = {
        productName,
        category,
        warranty,
        guarantee,
        quantity: quantity ? Number(quantity) : 0,
        expiryDate: expiryDate || null,
      };

      const res = await fetch("http://localhost:4000/admin/addproduct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      const data = await res.json();

      alert("Product added successfully ✅");
      console.log("Added product:", data);

      // Clear form
      setProductName("");
      setCategory("");
      setWarranty("");
      setGuarantee("");
      setQuantity("");
      setExpiryDate("");
    } catch (err) {
      console.error("Error adding product:", err);
      alert("Error adding product ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="g-sidenav-show bg-gray-100">
      <Sidebar />
      <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg">
        <Navbar />

        <div className="container-fluid py-4">
          <div className="row">
            <div className="col-12">
              <div className="card my-4">
                <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                  <div className="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                    <h6 className="text-white text-capitalize ps-3">Add Product</h6>
                  </div>
                </div>

                <div className="card-body px-4 pb-2">
                  <form onSubmit={handleSubmit}>
                    {/* Product Name */}
                    <div className="mb-3">
                      <label className="form-label">Product Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                        required
                      />
                    </div>

                    {/* Category */}
                    <div className="mb-3">
                      <label className="form-label">Category</label>
                      <select
                        className="form-control"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                      >
                        <option value="">-- Select category --</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Warranty */}
                    <div className="mb-3">
                      <label className="form-label">Warranty</label>
                      <input
                        type="text"
                        className="form-control"
                        value={warranty}
                        onChange={(e) => setWarranty(e.target.value)}
                        placeholder="e.g., 1 year / 12 months"
                      />
                    </div>

                    {/* Guarantee */}
                    <div className="mb-3">
                      <label className="form-label">Guarantee</label>
                      <input
                        type="text"
                        className="form-control"
                        value={guarantee}
                        onChange={(e) => setGuarantee(e.target.value)}
                        placeholder="e.g., manufacturer guarantee"
                      />
                    </div>

                    {/* Quantity */}
                    <div className="mb-3">
                      <label className="form-label">Quantity</label>
                      <input
                        type="number"
                        min="0"
                        className="form-control"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                      />
                    </div>

                    {/* Expiry Date (optional) */}
                    <div className="mb-3">
                      <label className="form-label">Expiry Date (if applicable)</label>
                      <input
                        type="date"
                        className="form-control"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                      />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading}>
                      {loading ? "Adding..." : "Add Product"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Add_product;
