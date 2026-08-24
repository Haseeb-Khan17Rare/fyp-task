const { StatusCodes } = require("http-status-codes");
const db = require("../models");

// ==========================
// CREATE COURSE
// ==========================

// ==========================
// CREATE COURSE
// ==========================

const createCourse = async (req, res) => {
    try {
  
      const newCourse = await db.Course.create({
  
        course_name: req.body.course_name,
  
        course_code: req.body.course_code,
  
        teacher_id: req.body.teacher_id || null,
  
        class_id: req.body.class_id,
  
        total_marks: req.body.total_marks || 100,
  
        status: req.body.status ?? true
  
      });
  
  
      res.status(StatusCodes.CREATED).json({
  
        message: "Course Created Successfully",
  
        data: newCourse
  
      });
  
  
    } catch (error) {
  
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
  
        message: error.message
  
      });
  
    }
  };
// ==========================
// GET ALL COURSES (ADMIN)
// ==========================

const getCourses = async (req, res) => {
  try {
    const courses = await db.Course.findAll({
      include: [
        {
          model: db.Teacher,
          as: "Teacher",
          attributes: ["id", "name"],
        },

        {
          model: db.Class,
          as: "Class",
          attributes: ["id", "class_name", "section"],
        },
      ],
    });

    res.status(StatusCodes.OK).json(courses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// GET TEACHER COURSES
// ==========================

const getTeacherCourses = async (req,res)=>{
    try{

        console.log("LOGIN USER:", req.user);

        const teacherId = req.user.id;


        const teacher = await db.Teacher.findOne({
            where:{
                user_id: teacherId
            }
        });


        console.log("TEACHER PROFILE:", teacher);


        if(!teacher){
            return res.status(404).json({
                message:"Teacher profile not found"
            });
        }


        console.log("TEACHER ID:", teacher.id);


        const courses = await db.Course.findAll({
            where:{
                teacher_id: teacher.id
            }
        });


        console.log("COURSES COUNT:", courses.length);

        console.log("TEACHER COURSES:", courses);


        res.json({
            success:true,
            data:courses
        });


    }catch(error){

        console.log(error);

        res.status(500).json({
            message:error.message
        });

    }
};

// ==========================
// UPDATE COURSE
// ==========================

const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await db.Course.findByPk(id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    await course.update(req.body);

    res.json({
      message: "Course Updated Successfully",

      data: course,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// DELETE COURSE
// ==========================

const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await db.Course.findByPk(id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    await course.destroy();

    res.json({
      message: "Course Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// STUDENT COURSES
// ==========================

const getStudentCourses = async (req, res) => {
  try {
    const { studentId } = req.params;

    const student = await db.Student.findByPk(studentId);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    const courses = await db.Course.findAll({
      where: {
        class_id: student.class_id,
      },

      include: [
        {
          model: db.Teacher,

          as: "Teacher",

          attributes: ["id", "name"],
        },

        {
          model: db.Class,

          as: "Class",

          attributes: ["id", "class_name", "section"],
        },
      ],
    });

    res.json({
      success: true,

      data: courses,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createCourse,

  getCourses,

  getTeacherCourses,

  updateCourse,

  deleteCourse,

  getStudentCourses,
};
