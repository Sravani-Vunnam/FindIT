const {
    getProfileService,
    updateProfileService,
} = require("../services/userService");

const getProfile = async (req, res) => {
    try {

        const user = await getProfileService(req.user.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        res.status(200).json({
            success: true,
            user,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch profile."
        });

    }
};
const updateProfile = async (req, res) => {
    try {
        const { name, phone } = req.body;

        if (!name || !phone) {
            return res.status(400).json({
                success: false,
                message: "Name and phone are required."
            });
        }

        const updatedUser = await updateProfileService(
            req.user.userId,
            name,
            phone
        );

        res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            user: updatedUser,
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Failed to update profile."
        });
    }
};

module.exports = {
    getProfile,
    updateProfile,
};