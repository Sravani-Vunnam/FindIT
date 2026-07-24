import { useEffect, useState } from "react";
import axios from "axios";

const MyRequests = () => {
    const [claims, setClaims] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5000/api/claims/my-requests",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setClaims(response.data.claims);

        } catch (error) {
            console.error(error);
            alert("Failed to load requests.");
        } finally {
            setLoading(false);
        }
    };
const markAsReturned = async (claimId) => {
    try {

        const token = localStorage.getItem("token");

        const response = await axios.put(
            `http://localhost:5000/api/claims/${claimId}/returned`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        alert(response.data.message);
        fetchRequests();

    } catch (error) {

        alert(
            error.response?.data?.message ||
            "Failed to mark item as returned."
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
        <div className="min-h-screen bg-slate-100 p-8">

            <h1 className="text-3xl font-bold mb-8">
                My Claim Requests
            </h1>

            {claims.length === 0 ? (
                <p>No claim requests found.</p>
            ) : (
                <div className="space-y-6">

                    {claims.map((claim) => (

                        <div
                            key={claim.id}
                            className="bg-white rounded-lg shadow p-6"
                        >
                            <h2 className="text-xl font-semibold">
                                {claim.title}
                            </h2>

                            <p className="mt-3">
                                <strong>Message:</strong> {claim.message}
                            </p>

                            <p className="mt-2">
                                <strong>Contact Number:</strong>{" "}
                                {claim.contact_number}
                            </p>

                            <p className="mt-2">
                                <strong>Preferred Meeting Location:</strong>{" "}
                                {claim.preferred_meeting_location || "Not provided"}
                            </p>

                            {claim.status === "Approved" && (
                                <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4">

                                    <h3 className="font-semibold text-green-700">
                                        🎉 Your Request Has Been Approved
                                    </h3>

                                    <p className="mt-3">
                                        <strong>Meeting Location:</strong>{" "}
                                        {claim.meeting_location}
                                    </p>

                                    <p className="mt-2">
                                        <strong>Instructions:</strong>{" "}
                                        {claim.handover_message || "No instructions provided"}
                                    </p>

                                    <p className="mt-3 text-green-700 font-medium">
    Please meet the owner at the location above.
</p>

{!claim.returned_at ? (
    <button
        onClick={() => markAsReturned(claim.id)}
        className="mt-4 bg-slate-600 hover:bg-slate-700 text-white px-5 py-2 rounded-lg"
    >
        Mark as Returned
    </button>
) : (
    <div className="mt-4 text-slate-700 font-semibold">
        ✅ Returned on{" "}
        {new Date(claim.returned_at).toLocaleString()}
    </div>
)}

                                </div>
                            )}

                            <p className="mt-4">
                                <strong>Status:</strong>{" "}
                                <span
                                    className={
                                        claim.status === "Approved"
                                            ? "text-green-600 font-semibold"
                                            : claim.status === "Rejected"
                                            ? "text-red-600 font-semibold"
                                            : "text-yellow-600 font-semibold"
                                    }
                                >
                                    {claim.status}
                                </span>
                            </p>

                            <p className="mt-2 text-sm text-gray-500">
                                Submitted on{" "}
                                {new Date(claim.created_at).toLocaleString()}
                            </p>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
};

export default MyRequests;