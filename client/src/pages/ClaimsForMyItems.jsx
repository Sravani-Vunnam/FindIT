import { useEffect, useState } from "react";
import axios from "axios";

const ClaimsForMyItems = () => {
    const [claims, setClaims] = useState([]);
    const [loading, setLoading] = useState(true);

    const [showApproveModal, setShowApproveModal] = useState(false);
    const [selectedClaimId, setSelectedClaimId] = useState(null);
    const [selectedClaim, setSelectedClaim] = useState(null);

    const [meetingLocation, setMeetingLocation] = useState("");
    const [handoverMessage, setHandoverMessage] = useState("");

    useEffect(() => {
        fetchClaims();
    }, []);

    const fetchClaims = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5000/api/claims/my-items",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log(response.data.claims);

            setClaims(response.data.claims);
        } catch (error) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to load claims."
            );
        } finally {
            setLoading(false);
        }
    };

    const approveClaim = (claim) => {
        setSelectedClaim(claim);
        setSelectedClaimId(claim.id);
        setMeetingLocation("");
        setHandoverMessage("");
        setShowApproveModal(true);
    };

    const confirmApprove = async () => {
        if (!meetingLocation.trim()) {
            alert("Meeting location is required.");
            return;
        }

        try {
            const token = localStorage.getItem("token");

            const response = await axios.put(
                `http://localhost:5000/api/claims/${selectedClaimId}/approve`,
                {
                    meetingLocation,
                    handoverMessage,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert(response.data.message);

            setShowApproveModal(false);
            setSelectedClaim(null);

            fetchClaims();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to approve claim."
            );
        }
    };

    const rejectClaim = async (claimId) => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.put(
                `http://localhost:5000/api/claims/${claimId}/reject`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert(response.data.message);
            fetchClaims();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to reject claim."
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
                Claims On My Items
            </h1>

            {claims.length === 0 ? (
                <p>No claims received yet.</p>
            ) : (
                <div className="space-y-6">

                    {claims.map((claim) => (

                        <div
                            key={claim.id}
                            className="bg-white rounded-lg shadow p-6"
                        >

                            <h2 className="text-2xl font-semibold">
                                {claim.title}
                            </h2>

                            <p className="mt-3">
                                <strong>Claimed By:</strong> {claim.name}
                            </p>

                            <p className="mt-2">
                                <strong>Email:</strong> {claim.email}
                            </p>

                            <p className="mt-2">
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
                                <>
                                    <p className="mt-2">
                                        <strong>Final Meeting Location:</strong>{" "}
                                        {claim.meeting_location}
                                    </p>

                                    <p className="mt-2">
                                        <strong>Instructions:</strong>{" "}
                                        {claim.handover_message || "No instructions provided"}
                                    </p>
                                </>
                            )}

                            <p className="mt-2">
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

                            {claim.status === "Pending" && (
                                <div className="flex gap-4 mt-6">

                                    <button
                                        onClick={() => approveClaim(claim)}
                                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
                                    >
                                        {claim.item_type === "Found"
                                            ? "Approve Claim"
                                            : "Accept Finder"}
                                    </button>

                                    <button
                                        onClick={() => rejectClaim(claim.id)}
                                        className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
                                    >
                                        {claim.item_type === "Found"
                                            ? "Reject Claim"
                                            : "Not My Item"}
                                    </button>

                                </div>
                            )}

                        </div>

                    ))}

                </div>
            )}
                        {showApproveModal && (

                <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

                    <div className="bg-white rounded-2xl p-6 w-full max-w-lg">

                        <h2 className="text-2xl font-bold">
                            {selectedClaim?.item_type === "Found"
                                ? "Approve Claim"
                                : "Accept Finder"}
                        </h2>

                        <p className="text-slate-500 mt-2">
                            {selectedClaim?.item_type === "Found"
                                ? "Enter the meeting details for handing over the item."
                                : "Enter the meeting details to collect your lost item from the finder."}
                        </p>

                        <label className="block mt-5 mb-2 font-medium">
                            Meeting Location
                        </label>

                        <input
                            type="text"
                            value={meetingLocation}
                            onChange={(e) => setMeetingLocation(e.target.value)}
                            className="w-full border rounded-lg p-3"
                            placeholder="Example: Library Entrance"
                        />

                        <label className="block mt-5 mb-2 font-medium">
                            Instructions (Optional)
                        </label>

                        <textarea
                            rows={4}
                            value={handoverMessage}
                            onChange={(e) => setHandoverMessage(e.target.value)}
                            className="w-full border rounded-lg p-3"
                            placeholder="Example: I'll be there around 5 PM."
                        />

                        <div className="flex justify-end gap-3 mt-6">

                            <button
                                onClick={() => {
                                    setShowApproveModal(false);
                                    setSelectedClaim(null);
                                }}
                                className="px-5 py-2 rounded-lg border"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={confirmApprove}
                                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
                            >
                                {selectedClaim?.item_type === "Found"
                                    ? "Approve Claim"
                                    : "Accept Finder"}
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};

export default ClaimsForMyItems;