import { MapPin, Clock, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const MyItemCard = ({ item, onDelete }) => {
    return (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition">

            {/* Image */}
            <div className="relative h-36 overflow-hidden">
                <img
                    src={
                        item.imageUrls?.length
                            ? item.imageUrls[0]
                            : "https://placehold.co/600x400?text=No+Image"
                    }
                    alt={item.title}
                    className="w-full h-full object-cover"
                />

                <span
                    className={`absolute top-3 left-3 px-3 py-1 rounded-md text-xs font-semibold text-white ${
                        item.type === "Lost"
                            ? "bg-red-600"
                            : "bg-slate-900"
                    }`}
                >
                    {item.type}
                </span>
            </div>

            {/* Content */}
            <div className="p-4">

                <div className="flex justify-between items-start">

                    <h3 className="text-base font-semibold">
                        {item.title}
                    </h3>

                    <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs">
                        {item.category}
                    </span>

                </div>

                <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                    {item.description}
                </p>

                <div className="mt-3 space-y-1 text-sm text-slate-500">

                    <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        {item.location}
                    </div>

                    <div className="flex items-center gap-2">
                        <Clock size={16} />
                        {item.status}
                    </div>

                </div>

                {/* Buttons */}

                <div className="mt-4 flex flex-col gap-2">

                    <Link
                        to={`/items/${item.id}`}
                        className="w-full bg-slate-900 text-white text-center py-1.5 rounded-lg text-sm ..."
                    >
                        View Details
                    </Link>

                    <div className="flex gap-3">

                        <Link
                            to={`/edit-item/${item.id}`}
                            className="flex-1 flex justify-center items-center gap-2 border border-slate-300 rounded-lg py-1.5 hover:bg-slate-100"
                        >
                            <Pencil size={16} />
                            Edit
                        </Link>

                        <button
                            onClick={() => onDelete(item.id)}
                            className="flex-1 flex justify-center items-center gap-2 bg-red-600 text-white rounded-lg py-1.5 hover:bg-red-700"
                        >
                            <Trash2 size={16} />
                            Delete
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default MyItemCard;