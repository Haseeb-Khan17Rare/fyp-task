const db = require("../models");
console.log("STUDENT CONTROLLER LOADED");
const bcrypt = require("bcryptjs");
const { StatusCodes } = require("http-status-codes");
const { Op } = require("sequelize");

// Create Student
const createStudent = async (req, res) => {
    const transaction = await db.sequelize.transaction();

    try {
        const {
            first_name,
            last_name,
            email,
            password,
            father_name,
            gender,
            class_id,
            username,
            ...otherDetails
        } = req.body;

        console.log("REQUEST DATA:", req.body);

        const generatedUsername =
            username ||
            email?.split("@")[0] ||
            `student_${Date.now()}`;

        // Check Email
        if (email) {
            const existingEmail = await db.User.findOne({
                where: { email }
            });

            if (existingEmail) {
                await transaction.rollback();
                return res.status(400).json({
                    success: false,
                    message: "Email already exists"
                });
            }
        }

        // Check Username
        const existingUsername = await db.User.findOne({
            where: {
                username: generatedUsername
            }
        });

        let finalUsername = generatedUsername;

        if (existingUsername) {
            finalUsername = `${generatedUsername}_${Date.now()}`;
        }

        const studentPassword = password || "student123";

        const hashedPassword = await bcrypt.hash(
            studentPassword,
            10
        );


        // Create User
        const newUser = await db.User.create({
            full_name: `${first_name} ${last_name}`,
            username: finalUsername,
            email:
                email ||
                `${first_name.toLowerCase()}_${Date.now()}@student.com`,
            password_hash: hashedPassword,
            role: "student"
        }, {
            transaction
        });

        console.log("USER CREATED ID:", newUser.id);

        // Create Student
        console.log("BEFORE STUDENT CREATE");

        const newStudent = await db.Student.create({
            user_id: newUser.id,
            first_name: first_name,
            last_name: last_name,
            father_name: father_name || "Not Provided",
            gender: gender || "Male",
            class_id: Number(class_id) || 1,
            phone: otherDetails.phone || null,
            email: email || null,
            address: otherDetails.address || null
        }, {
            transaction
        });

        console.log("STUDENT CREATED ID:", newStudent.id);

        await transaction.commit();

        return res.status(201).json({
            success: true,
            message: "Student Created Successfully",
        
            credentials: {
                username: finalUsername,
                email: newUser.email,
                password: studentPassword
            },
        
            data: newStudent
        });

    } catch (error) {
        await transaction.rollback();

        // Yeh detailed error terminal par print karega taake asal wajah pata chal sake
        console.error("CREATE STUDENT ERROR FULL:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
            details: error.errors ? error.errors.map(e => e.message) : null
        });
    }
};


const getTeacherStudents = async (req,res)=>{
    try{

        const teacherUserId = req.user.id;

        console.log("TEACHER USER ID:", teacherUserId);


        const teacher = await db.Teacher.findOne({
            where:{
                user_id: teacherUserId
            }
        });


        if(!teacher){
            return res.status(404).json({
                message:"Teacher not found"
            });
        }


        const courses = await db.Course.findAll({
            where:{
                teacher_id: teacher.id
            }
        });


        const classIds = courses.map(
            course => course.class_id
        );


        const students = await db.Student.findAll({
            where:{
                class_id: classIds
            },
            include:[
                {
                    model: db.Class,
                    as:"Class",
                    attributes:[
                        "class_name",
                        "section"
                    ]
                }
            ]
        });


        res.json({
            success:true,
            data:students
        });


    }catch(error){

        console.log(error);

        res.status(500).json({
            message:error.message
        });

    }
};


// Get All Students
const getStudents = async (req, res) => {
    try {
        const students = await db.Student.findAll();

        return res.status(200).json({
            success: true,
            data: students
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// Get Student By ID
const getStudentById = async (req, res) => {
    try {
        const { id } = req.params;

        const student = await db.Student.findByPk(id, {
            include: [
                {
                    model: db.Class,
                    as: "Class",
                    attributes: [
                        "id",
                        "class_name",
                        "section"
                    ]
                }
            ]
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: student
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// Update Student
const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const student = await db.Student.findByPk(id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        await student.update(req.body);

        return res.status(200).json({
            success: true,
            message: "Student Updated",
            data: student
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// Delete Student
const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const student = await db.Student.findByPk(id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        await student.destroy();

        return res.status(200).json({
            success: true,
            message: "Student Deleted"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



module.exports = {
    createStudent,
    getStudents,
    getTeacherStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};