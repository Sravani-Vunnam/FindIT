import ItemCard from "./ItemCard";

const RecentPosts = ({ items }) => {
  return (
    <section className="max-w-[1200px] mx-auto px-6 pt-0 pb-6 py-10">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-3xl font-bold text-slate-900">
          Recent Posts
        </h2>

        <span className="text-slate-500">
          {items.length} Items
        </span>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}

      </div>

    </section>
  );
};

export default RecentPosts;