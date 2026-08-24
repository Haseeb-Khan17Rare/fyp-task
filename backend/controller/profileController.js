const db = require("../models");
const { StatusCodes } = require("http-status-codes");

// 1. Create Profile
const createProfile = async (req, res) => {
    try {
        const { user_id } = req.body;

        // Check if profile already exists for this user (since it's a 1:1 relationship)
        const existingProfile = await db.Profile.findOne({ where: { user_id } });
        if (existingProfile) {
            return res.status(StatusCodes.BAD_REQUEST).json({
                message: "A profile for this user already exists."
            });
        }

        const newProfile = await db.Profile.create(req.body);
        
        res.status(StatusCodes.CREATED).json({
            message: "Profile Created Successfully",
            data: newProfile
        });
    } catch (error) {
        console.error("EXACT BACKEND ERROR:", error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

// 2. Get All Profiles
const getProfiles = async (req, res) => {
    try {
        const profiles = await db.Profile.findAll();
        res.status(StatusCodes.OK).json({
            message: "Profiles Fetched Successfully",
            data: profiles
        });
    } catch (error) {
        console.error("EXACT BACKEND ERROR:", error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

// 3. Get Single Profile by ID
const getProfileById = async (req, res) => {
    try {
        const { id } = req.params;
        const profile = await db.Profile.findByPk(id);

        if (!profile) {
            return res.status(StatusCodes.NOT_FOUND).json({
                message: "Profile not found"
            });
        }

        res.status(StatusCodes.OK).json({
            message: "Profile Fetched Successfully",
            data: profile
        });
    } catch (error) {
        console.error("EXACT BACKEND ERROR:", error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

// 4. Update Profile
const updateProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const [updated] = await db.Profile.update(req.body, {
            where: { id: id }
        });

        if (!updated) {
            return res.status(StatusCodes.NOT_FOUND).json({
                message: "Profile not found or no changes made"
            });
        }

        const updatedProfile = await db.Profile.findByPk(id);
        res.status(StatusCodes.OK).json({
            message: "Profile Updated Successfully",
            data: updatedProfile
        });
    } catch (error) {
        console.error("EXACT BACKEND ERROR:", error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

// 5. Delete Profile
const deleteProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await db.Profile.destroy({
            where: { id: id }
        });

        if (!deleted) {
            return res.status(StatusCodes.NOT_FOUND).json({
                message: "Profile not found"
            });
        }

        res.status(StatusCodes.OK).json({
            message: "Profile Deleted Successfully"
        });
    } catch (error) {
        console.error("EXACT BACKEND ERROR:", error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

module.exports = {
    createProfile,
    getProfiles,
    getProfileById,
    updateProfile,
    deleteProfile
};