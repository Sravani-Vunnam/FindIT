import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function ReportForm() {
  const [formData, setFormData] = useState({
    type: "",
    title: "",
    category: "",
    description: "",
    location: "",
    date: "",
    contactNumber: "",
    image: null,
  });
 const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !formData.title ||
    !formData.description ||
    !formData.category ||
    !formData.location ||
    !formData.type
  ) {
    alert("Please fill all required fields.");
    return;
  }

  try {
    let imageUrls = [];

if (formData.image) {
    const imageData = new FormData();

    imageData.append("image", formData.image);

    const uploadResponse = await axios.post(
        "http://localhost:5000/api/upload",
        imageData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    imageUrls.push(uploadResponse.data.secure_url);
}
    const token = localStorage.getItem("token");

    const response = await axios.post(
    "http://localhost:5000/api/items",
    {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        location: formData.location,
        type: formData.type,
        item_date: formData.date,
        contact_number: formData.contactNumber,
        imageUrls,
    },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(response.data.message);

    navigate("/dashboard");

  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
      "Failed to report item."
    );
  }
};

  return (
    <form
  className="space-y-6"
  onSubmit={handleSubmit}
>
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

      {/* Item Name */}
      <div>
        <label
  htmlFor="title"
  className="block text-sm font-medium text-slate-700 mb-2"
>
  Item Name
</label>

<input
  id="title"
  type="text"
  name="title"
  value={formData.title}
  onChange={handleChange}
  placeholder="Enter item name"
  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
/>
      </div>

      {/* Category */}
      <div>
        <label
  htmlFor="category"
  className="block text-sm font-medium text-slate-700 mb-2"
>
  Category
</label>

<select
  id="category"
  name="category"
  value={formData.category}
  onChange={handleChange}
  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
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

      {/* Description */}
      <div>
        <label
  htmlFor="description"
  className="block text-sm font-medium text-slate-700 mb-2"
>
  Description
</label>

<textarea
  id="description"
  rows="4"
  name="description"
  value={formData.description}
  onChange={handleChange}
  placeholder="Describe the item..."
  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
/>
      </div>

      {/* Location */}
      <div>
        <label
  htmlFor="location"
  className="block text-sm font-medium text-slate-700 mb-2"
>
  Location
</label>

<input
  id="location"
  type="text"
  name="location"
  value={formData.location}
  onChange={handleChange}
  placeholder="Where was it lost or found?"
  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
/>
      </div>

      {/* Date */}
      <div>
       <label
  htmlFor="date"
  className="block text-sm font-medium text-slate-700 mb-2"
>
  Date
</label>

<input
  id="date"
  type="date"
  name="date"
  value={formData.date}
  onChange={handleChange}
  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
/>
      </div>

      {/* Image */}
      <div>
       <label
  htmlFor="image"
  className="block text-sm font-medium text-slate-700 mb-2"
>
  Upload Image
</label>

<input
  type="file"
  accept="image/*"
  onChange={(e) =>
    setFormData((prev) => ({
      ...prev,
      image: e.target.files[0],
    }))
  }
/>
      </div>

      {/* Contact */}
      <div>
        <label
  htmlFor="contactNumber"
  className="block text-sm font-medium text-slate-700 mb-2"
>
  Contact Number
</label>

<input
  id="contactNumber"
  type="text"
  name="contactNumber"
  value={formData.contactNumber}
  onChange={handleChange}
  placeholder="Enter contact number"
  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
/>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="w-full bg-slate-600 text-white py-3 rounded-lg font-semibold hover:bg-slate-700 transition"
      >
        Report Item
      </button>
    </form>
  );
}

export default ReportForm;