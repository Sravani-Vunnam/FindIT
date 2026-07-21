const {
    createItemService,
    getAllItemsService,
    getMyItemsService,
    getItemByIdService,
    updateItemService,
    deleteItemService
} = require("../services/itemService");

const createItem = async (req, res) => {
    try {

        const item = await createItemService(req.body, req.user);

        res.status(201).json({
            success: true,
            message: "Item created successfully.",
            item
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};
const getAllItems = async (req, res) => {
    try {
        const result = await getAllItemsService(req.query);

        res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch items."
        });
    }
};
const getMyItems = async (req, res) => {
    try {

        const items = await getMyItemsService(req.user.userId);

        res.status(200).json({
            success: true,
            count: items.length,
            items
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getItemById = async (req, res) => {
    try {

        const item = await getItemByIdService(req.params.id);

        res.status(200).json({
            success: true,
            item
        });

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        });

    }
};

const updateItem = async (req, res) => {
    try {

        const item = await updateItemService(
            req.params.id,
            req.body,
            req.user.userId
        );

        res.status(200).json({
            success: true,
            message: "Item updated successfully.",
            item
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};
const deleteItem = async (req, res) => {
    try {

        await deleteItemService(
            req.params.id,
            req.user.userId
        );

        res.status(200).json({
            success: true,
            message: "Item deleted successfully."
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};
module.exports = {
    createItem,
    getAllItems,
    getMyItems,
    getItemById,
    updateItem,
    deleteItem
};