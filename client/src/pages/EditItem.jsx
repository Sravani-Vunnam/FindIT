import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    type: "",
    title: "",
    category: "",
    description: "",
    location: "",
    date: "",
    contactNumber: "",
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchItem();
  }, []);

  const fetchItem = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/items/${id}`
      );

      const item = response.data.item;

      setFormData({
        type: item.type,
        title: item.title,
        category: item.category,
        description: item.description,
        location: item.location,
        date: item.item_date?.split("T")[0] || "",
        contactNumber: item.contact_number || "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to load item.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(
        `http://localhost:5000/api/items/${id}`,
        {
          title: formData.title,
          description: formData.description,
          category: formData.category,
          location: formData.location,
          type: formData.type,
          item_date: formData.date,
          contact_number: formData.contactNumber,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);
      navigate("/my-items");
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to update item."
      );
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8 mt-8">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">
        Edit Item
      </h1>

      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Type */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Type
          </label>

          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="type"
                value="Lost"
                checked={formData.type === "Lost"}
                onChange={handleChange}
              />
              <span>Lost</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="type"
                value="Found"
                checked={formData.type === "Found"}
                onChange={handleChange}
              />
              <span>Found</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Item Name
          </label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Category
          </label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          >
            <option value="">Select Category</option>
            <option value="Accessories">Accessories</option>
            <option value="Electronics">Electronics</option>
            <option value="Documents">Documents</option>
            <option value="ID Cards">ID Cards</option>
            <option value="Books">Books</option>
            <option value="Bags">Bags</option>
            <option value="Clothing">Clothing</option>
            <option value="Jewelry">Jewelry</option>
            <option value="Keys">Keys</option>
            <option value="Mobile Phones">Mobile Phones</option>
            <option value="Wallets">Wallets</option>
            <option value="Water Bottles">Water Bottles</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Description
          </label>

          <textarea
            rows="4"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Location
          </label>

          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Date
          </label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Contact Number
          </label>

          <input
            type="text"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-slate-600 text-white py-3 rounded-lg font-semibold hover:bg-slate-700 transition"
        >
          Update Item
        </button>
      </form>
    </div>
  );
}

export default EditItem;