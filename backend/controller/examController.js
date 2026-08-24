const db = require("../models");
const { Exam, Course, Class } = db;
const { StatusCodes } = require("http-status-codes");

const getExams = async (req, res) => {
    try {
        const exams = await Exam.findAll({
            include: [
                { model: Course, as: 'Course', attributes: ['id', 'course_name', 'course_code'] },
                { model: Class, as: 'Class', attributes: ['id', 'class_name', 'section'] }
            ]
        });
        res.status(StatusCodes.OK).json(exams);
    } catch (error) {
        console.error("Error fetching exams:", error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

const createExam = async (req, res) => {
    try {
        const newExam = await Exam.create(req.body);
        res.status(StatusCodes.CREATED).json({
            message: "Exam Created Successfully",
            data: newExam
        });
    } catch (error) {
        console.error("Error creating exam:", error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
};

const getTeacherExams = async (req,res)=>{
    console.log("🔥 EXAM API HIT");

    try{

        const teacherUserId = req.user.id;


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


        // teacher ke courses nikalo
        const courses = await db.Course.findAll({
            where:{
                teacher_id: teacher.id
            },
            attributes:["id"]
        });


        const courseIds = courses.map(
            course => course.id
        );


        // sirf in courses ke exams
        const exams = await db.Exam.findAll({

            where:{
                course_id: courseIds
            },

            include:[
                {
                    model: db.Course,
                    as:"Course",
                    attributes:[
                        "course_name",
                        "course_code"
                    ]
                },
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

        console.log("Teacher:", teacher.id);

console.log("Courses:", courseIds);

console.log("Exams:", exams);


        return res.json({

            success:true,

            data:exams

        });


    }catch(error){

        console.log("EXAM ERROR:",error);

        res.status(500).json({
            message:error.message
        });

    }
};
const updateExam = async (req, res) => {
    try {
        const { id } = req.params;
        const [updated] = await Exam.update(req.body, {
            where: { id: id }
        });
        if (!updated) {
            return res.status(StatusCodes.NOT_FOUND).json({ message: "Exam not found" });
        }
        res.status(StatusCodes.OK).json({ message: "Exam Updated Successfully" });
    } catch (error) {
        console.error("Error updating exam:", error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: error.message });
    }
};

const deleteExam = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Exam.destroy({
            where: { id: id }
        });
        if (!deleted) {
            return res.status(StatusCodes.NOT_FOUND).json({ message: "Exam not found" });
        }
        res.status(StatusCodes.OK).json({ message: "Exam Deleted Successfully" });
    } catch (error) {
        console.error("Error deleting exam:", error);
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: error.message });
    }
};

module.exports = {
    createExam,
    getExams,
    getTeacherExams,
    updateExam,
    deleteExam
};