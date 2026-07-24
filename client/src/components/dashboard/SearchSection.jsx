import { Search } from "lucide-react";

const SearchSection = ({
  search,
  setSearch,
  category,
  setCategory,
  type,
  setType,
}) => {
  return (
    <section className="bg-white">
      <div className="max-w-[1200px] mx-auto px-6 pt-0 py-8">
        <div className="py-6 border-b border-slate-200">
          {/* Search Row */}
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />

              <input
                type="text"
                placeholder="Search lost or found items..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-11 border border-slate-200 px-11 text-[15px] outline-none
                focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
              />
            </div>

            {/* Category */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-11 w-44 border border-slate-200 px-3 text-sm outline-none
              focus:border-slate-900"
            >
              <option value="">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="ID Cards">ID Cards</option>
              <option value="Bags">Bags</option>
              <option value="Books">Books</option>
              <option value="Keys">Keys</option>
              <option value="Wallets">Wallets</option>
              <option value="Water Bottles">Water Bottles</option>
              <option value="Clothing">Clothing</option>
              <option value="Accessories">Accessories</option>
              <option value="Others">Others</option>
            </select>

            {/* Status */}
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="h-11 w-36 border border-slate-200 px-3 text-sm outline-none
              focus:border-slate-900"
            >
              <option value="">All</option>
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchSection;