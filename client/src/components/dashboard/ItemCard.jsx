import { MapPin, User } from "lucide-react";
import { Link } from "react-router-dom";

const ItemCard = ({ item }) => {
  return (
    <Link to={`/items/${item.id}`}>
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer">

        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={
              item.imageUrls?.[0] && !item.imageUrls[0].includes("demo")
                ? item.imageUrls[0]
                : "https://placehold.co/600x400?text=No+Image"
            }
            alt={item.title}
            className="w-full h-full object-cover"
          />

          {/* Lost / Found Badge */}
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
        <div className="p-5">
          <div className="flex justify-between items-start gap-3">
            <h3 className="text-base font-semibold text-slate-900 line-clamp-2">
              {item.title}
            </h3>

            <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-md whitespace-nowrap">
              {item.category}
            </span>
          </div>

          <p className="mt-3 text-sm text-slate-600 line-clamp-2">
            {item.description}
          </p>

         <div className="mt-4 space-y-2 text-sm text-slate-500">

  <div className="flex items-center gap-2">
    <User size={16} />
    <span>
      Posted by{" "}
      <span className="font-medium text-slate-700">
        {item.owner_name}
      </span>
    </span>
  </div>

  <div className="flex items-center gap-2">
    <MapPin size={16} />
    <span>{item.location}</span>
  </div>

</div>
        </div>

      </div>
    </Link>
  );
};

export default ItemCard;