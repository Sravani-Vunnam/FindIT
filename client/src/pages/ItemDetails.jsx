import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import {
    ArrowLeft,
    MapPin,
    CalendarDays,
    User,
    Phone,
    X
} from "lucide-react";

const ItemDetails = () => {
    const { id } = useParams();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [selectedImage, setSelectedImage] = useState(0);
    const [showImage, setShowImage] = useState(false);
    const [contactNumber, setContactNumber] = useState("");
    const [preferredMeetingLocation, setPreferredMeetingLocation] = useState("");
    const token = localStorage.getItem("token");

const currentUser = token
    ? JSON.parse(atob(token.split(".")[1]))
    : null;

const isOwner =
    Number(currentUser?.userId) === Number(item?.ownerId);    useEffect(() => {
        const fetchItem = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/items/${id}`
                );

                setItem(response.data.item);
            } catch (error) {
                console.error(error);
                alert("Failed to load item.");
            } finally {
                setLoading(false);
            }
        };

        fetchItem();
    }, [id]);

    const handleClaim = async () => {
        if (!message.trim()) {
            alert("Please enter a message.");
            return;
        }

        try {
            const token = localStorage.getItem("token");

            const response = await axios.post(
                "http://localhost:5000/api/claims",
                {
    itemId: item.id,
    message,
    contactNumber,
    preferredMeetingLocation,
},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert(response.data.message);
            setMessage("");
            setContactNumber("");
            setPreferredMeetingLocation("");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to submit claim."
            );
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
                Loading...
            </div>
        );
    }

    if (!item) {
        return (
            <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
                Item not found.
            </div>
        );
    }
    const isFoundItem = item?.type === "Found";
    console.log("Current User:", currentUser);
console.log("Current User ID:", currentUser?.id);
console.log("Item Owner ID:", item?.ownerId);
console.log("Is Owner:", isOwner);
    return (
        <div className="bg-slate-50 min-h-screen">

            <div className="max-w-7xl mx-auto px-6 pt-2 py-8">

                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition mb-4"
                >
                    <ArrowLeft size={18} />
                    Back
                </Link>

<div className="grid lg:grid-cols-[1.15fr_1fr] gap-6 items-start">
                    {/* LEFT SIDE */}

                    <div>

                        <div className="overflow-hidden rounded-3xl bg-white shadow-xl">

                            <img
    src={
        item.imageUrls?.length
            ? item.imageUrls[selectedImage]
            : "https://placehold.co/800x800?text=No+Image"
    }
    alt={item.title}
    onClick={() => setShowImage(true)}
    className="w-full h-[460px] object-cover hover:scale-105 transition duration-500 cursor-zoom-in"
/>

                        </div>

                        {item.imageUrls?.length > 1 && (

                            <div className="flex gap-3 mt-5">

                                {item.imageUrls.map((image, index) => (

                                    <img
                                        key={index}
                                        src={image}
                                        alt=""
                                        onClick={() => setSelectedImage(index)}
                                        className={`w-24 h-24 rounded-xl object-cover cursor-pointer transition border-2 ${
                                            selectedImage === index
                                                ? "border-slate-900"
                                                : "border-transparent"
                                        }`}
                                    />

                                ))}

                            </div>
                            

                        )}
                         <div className="mt-4 bg-white rounded-3xl shadow-md border border-slate-200 p-7 space-y-6">

                            <div className="flex items-center gap-4">

                                <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center">
                                    <MapPin size={20} />
                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Location
                                    </p>

                                    <p className="font-semibold text-slate-800">
                                        {item.location}
                                    </p>

                                </div>

                            </div>

                            <div className="flex items-center gap-4">

                                <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center">
                                    <CalendarDays size={20} />
                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Date
                                    </p>

                                    <p className="font-semibold text-slate-800">
                                        {item.item_date || "Not Available"}
                                    </p>

                                </div>

                            </div>
                                              <div className="flex items-center gap-4">

                                <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center">
                                    <User size={20} />
                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Posted By
                                    </p>

                                    <p className="font-semibold text-slate-800">
                                        {item.owner_name || "Unknown"}
                                    </p>

                                </div>

                            </div>

                            <div className="flex items-center gap-3">

                                <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center">
                                    <Phone size={20} />
                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Contact Number
                                    </p>

                                    <p className="font-semibold text-slate-800">
                                        {item.contact_number || "Not Available"}
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* RIGHT SIDE */}

                    <div>

                        <div className="flex items-center gap-3">

                            <span
                                className={`px-4 py-1.5 rounded-full text-sm font-semibold text-white ${
                                    item.type === "Lost"
                                        ? "bg-red-600"
                                        : "bg-emerald-600"
                                }`}
                            >
                                {item.type}
                            </span>

                            <span className="px-4 py-1.5 rounded-full bg-slate-200 text-slate-700 text-sm font-semibold">
                                {item.category}
                            </span>

                        </div>

                        <h1 className="text-5xl font-extrabold text-slate-900 mt-5 leading-tight">
                            {item.title}
                        </h1>

                        <p className="mt-5 text-slate-500 text-lg leading-8">
                            {item.description}
                        </p>

                        {/* CLAIM CARD */}
{isOwner ? (

    <div className="mt-4 bg-white rounded-3xl shadow-md border border-slate-200 p-8 text-center">

        <h2 className="text-2xl font-bold text-slate-900">
            This is your item
        </h2>

        <p className="text-slate-500 mt-3">
            You posted this item. You can manage it from your My Items page.
        </p>

        <Link
            to="/my-items"
            className="inline-block mt-6 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-semibold transition"
        >
            Go to My Items
        </Link>

    </div>

) : (

                       <div className="mt-4 bg-white rounded-3xl shadow-md border border-slate-200 p-7">

    <h2 className="text-2xl font-bold text-slate-900">
    {isFoundItem ? "Claim this Item" : "I Found This Item"}
</h2>

    <p className="text-slate-500 mt-2">
    {isFoundItem
        ? "Explain why you believe this item belongs to you. Mention any unique identifying details."
        : "Tell the owner where you found this item and provide any details that can help identify it."
    }
</p>

    {/* Reason */}

    <label className="block mt-5 mb-2 font-medium text-slate-700">
        {isFoundItem ? "Why is this your item?" : "How did you find this item?"}
    </label>

    <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={5}
placeholder={
    isFoundItem
        ? "Example: It has my name engraved inside the cover..."
        : "Example: I found this near the college library around 4 PM. It was lying on a bench."
}        className="w-full border border-slate-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-slate-900"
    />

    {/* Contact */}

    <label className="block mt-5 mb-2 font-medium text-slate-700">
        Contact Number
    </label>

    <input
        type="text"
        value={contactNumber}
        onChange={(e) => setContactNumber(e.target.value)}
        placeholder="Enter your contact number"
        className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-slate-900"
    />

    {/* Meeting Location */}

    <label className="block mt-5 mb-2 font-medium text-slate-700">
        Preferred Meeting Location <span className="text-slate-400">(Optional)</span>
    </label>

    <input
        type="text"
        value={preferredMeetingLocation}
        onChange={(e) => setPreferredMeetingLocation(e.target.value)}
        placeholder="Example: Library Entrance"
        className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-slate-900"
    />

    <button
        onClick={handleClaim}
        className="mt-6 w-full bg-slate-900 hover:bg-slate-800 transition text-white font-semibold py-4 rounded-2xl"
    >
{isFoundItem ? "Submit Claim" : "Notify Owner"}    </button>

</div>
)}      

                    </div>

                </div>

            </div>
  {showImage && (
    <div
        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6"
        onClick={() => setShowImage(false)}
    >
        <button
            onClick={() => setShowImage(false)}
            className="absolute top-6 right-6 text-white hover:text-gray-300"
        >
            <X size={36} />
        </button>

        <img
            src={item.imageUrls[selectedImage]}
            alt={item.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
        />
    </div>
)}
        </div>
    );
};

export default ItemDetails;          