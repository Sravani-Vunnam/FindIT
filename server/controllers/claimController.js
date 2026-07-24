const {
    createClaimService,
    getClaimsForMyItemsService,
    approveClaimService,
    rejectClaimService,
    getMyRequestsService,
    markAsReturnedService
} = require("../services/claimService");
const createClaim = async (req, res) => {
    try {

        const claim = await createClaimService(req.body, req.user);

        res.status(201).json({
            success: true,
            message: "Claim request created successfully.",
            claim
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};
const getClaimsForMyItems = async (req, res) => {
    try {

        const claims = await getClaimsForMyItemsService(req.user.userId);

        res.status(200).json({
            success: true,
            count: claims.length,
            claims
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
const approveClaim = async (req, res) => {
    try {

        const { meetingLocation, handoverMessage } = req.body;

const claim = await approveClaimService(
    req.params.id,
    req.user.userId,
    meetingLocation,
    handoverMessage
);
        res.status(200).json({
            success: true,
            message: "Claim approved successfully.",
            claim
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};
const rejectClaim = async (req, res) => {
    try {

        const claim = await rejectClaimService(
            req.params.id,
            req.user.userId
        );

        res.status(200).json({
            success: true,
            message: "Claim rejected successfully.",
            claim
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};
const getMyRequests = async (req, res) => {
    try {

        const claims = await getMyRequestsService(req.user.userId);

        res.status(200).json({
            success: true,
            count: claims.length,
            claims
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
const markAsReturned = async (req, res) => {
    try {

        const claim = await markAsReturnedService(
            req.params.id,
            req.user.userId
        );

        res.status(200).json({
            success: true,
            message: "Item marked as returned successfully.",
            claim
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};
module.exports = {
    createClaim,
    getClaimsForMyItems,
    approveClaim,
    rejectClaim,
    getMyRequests,
    markAsReturned
};