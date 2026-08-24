const { Department } = require("../models");
const { StatusCodes } = require("http-status-codes");

// 1. Create Department
const createDepartment = async (req, res) => {
    try {
        const newDepartment = await Department.create(req.body);
        res.status(StatusCodes.CREATED).json({
            message: "Department Created Successfully",
            data: newDepartment
        });
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

// 2. Get All Departments
const getDepartments = async (req, res) => {
    try {
        const departments = await Department.findAll();
        res.status(StatusCodes.OK).json(departments);
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

// 3. Get Single Department By ID
const getDepartmentById = async (req, res) => {
    try {
        const { id } = req.params;
        const department = await Department.findByPk(id);

        if (!department) {
            return res.status(StatusCodes.NOT_FOUND).json({ message: "Department not found" });
        }

        res.status(StatusCodes.OK).json(department);
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

// 4. Update Department
const updateDepartment = async (req, res) => {
    try {
        const { id } = req.params;
        const [updated] = await Department.update(req.body, {
            where: { id: id }
        });

        if (!updated) {
            return res.status(StatusCodes.NOT_FOUND).json({ message: "Department not found" });
        }

        const updatedDepartment = await Department.findByPk(id);
        res.status(StatusCodes.OK).json({
            message: "Department Updated Successfully",
            data: updatedDepartment
        });
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

// 5. Delete Department
const deleteDepartment = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Department.destroy({
            where: { id: id }
        });

        if (!deleted) {
            return res.status(StatusCodes.NOT_FOUND).json({ message: "Department not found" });
        }

        res.status(StatusCodes.OK).json({ message: "Department Deleted Successfully" });
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

module.exports = {
    createDepartment,
    getDepartments,
    getDepartmentById,
    updateDepartment,
    deleteDepartment
};