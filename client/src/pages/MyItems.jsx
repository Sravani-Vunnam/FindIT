import { useEffect, useState } from "react";
import axios from "axios";
import MyItemCard from "../components/Dashboard/MyItemCard";

const MyItems = () => {

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5000/api/items/my-items",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setItems(response.data.items);

        } catch (error) {

            console.error(error);
            alert("Failed to load items.");

        } finally {

            setLoading(false);

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this item?")) return;

        try {

            const token = localStorage.getItem("token");

            const response = await axios.delete(
                `http://localhost:5000/api/items/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert(response.data.message);

            fetchItems();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Failed to delete item."
            );

        }

    };

    if (loading) {

        return (
            <div className="min-h-screen flex justify-center items-center">
                Loading...
            </div>
        );

    }

    return (

        <div className="min-h-screen bg-slate-50 p-8">

            <h1 className="text-3xl font-bold mb-8">
                My Items
            </h1>

            {items.length === 0 ? (

                <p>You haven't posted any items yet.</p>

            ) : (

               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                    {items.map(item => (

                        <MyItemCard
                            key={item.id}
                            item={item}
                            onDelete={handleDelete}
                        />

                    ))}

                </div>

            )}

        </div>

    );

};

export default MyItems;