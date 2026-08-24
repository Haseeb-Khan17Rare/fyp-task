const db = require("../models/Session"); // index.js se models import karein
const { StatusCodes } = require("http-status-codes");
const createSession = async (req, res) => {
    try {
        // Sequelize ka .create() method
        const newSession = await db.Session.create(req.body);
        
        res.status(StatusCodes.CREATED).json({
            message: "Session Created Successfully",
            data: newSession
        });
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

const getSessions = async (req, res) => {
    try {
        // Sequelize ka .findAll() method
        const sessions = await db.Session.findAll();
        res.status(StatusCodes.CREATED).json(sessions);
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

module.exports = {
    createSession,
    getSessions
};