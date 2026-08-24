const db = require("../models");
const bcrypt = require("bcryptjs");
const { StatusCodes } = require("http-status-codes");


// Create Teacher
const createTeacher = async (req, res) => {
    try {

        const {
            name,
            phone,
            qualification,
            email,
            salary,
            joining_date,
            password,
            username
        } = req.body;


        const existingUser = await db.User.findOne({
            where: { email }
        });


        if(existingUser){
            return res.status(StatusCodes.BAD_REQUEST).json({
                message:"Email already exists"
            });
        }


        const teacherPassword = password || "teacher123";


        const hashPassword = await bcrypt.hash(
            teacherPassword,
            10
        );


        // Create User
        const user = await db.User.create({

            full_name:name,

            username: username || email.split("@")[0],

            email,

            password_hash:hashPassword,

            role:"teacher"

        });



        // Create Teacher
        const teacher = await db.Teacher.create({

            user_id:user.id,

            name,

            phone,

            qualification,

            email,

            salary,

            joining_date

        });



        res.status(StatusCodes.CREATED).json({

            message:"Teacher Created Successfully",

            login:{
                email,
                password:teacherPassword
            },

            data:teacher

        });



    }catch(error){

        console.log(error);

        res.status(500).json({
            message:error.message
        });

    }
};





// Get All Teachers
const getTeachers = async(req,res)=>{

    try{

        const teachers = await db.Teacher.findAll({

            include:[
                {
                    model:db.User,
                    as:"User",
                    attributes:[
                        "id",
                        "username",
                        "email",
                        "role"
                    ]
                }
            ]

        });


        res.status(200).json(teachers);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};






// Update Teacher
const updateTeacher = async(req,res)=>{

    try{

        const {id}=req.params;


        const teacher = await db.Teacher.findByPk(id);


        if(!teacher){

            return res.status(404).json({
                message:"Teacher not found"
            });

        }


        await teacher.update(req.body);



        res.status(200).json({

            message:"Teacher Updated Successfully",

            data:teacher

        });



    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};






// Delete Teacher
const deleteTeacher = async(req,res)=>{

    try{

        const {id}=req.params;


        const teacher = await db.Teacher.findByPk(id);


        if(!teacher){

            return res.status(404).json({
                message:"Teacher not found"
            });

        }



        await teacher.destroy();



        res.status(200).json({

            message:"Teacher Deleted Successfully"

        });



    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};


const getMyCourses = async (req, res) => {

    try {

        const userId = req.user.id;

        const teacher = await db.Teacher.findOne({
            where: {
                user_id: userId
            }
        });


        if(!teacher){
            return res.status(404).json({
                success:false,
                message:"Teacher profile not found"
            });
        }


        const courses = await db.Course.findAll({
            where:{
                teacher_id: teacher.id
            }
        });


        return res.status(200).json({
            success:true,
            data:courses
        });


    } catch(error){

        console.log(error);

        return res.status(500).json({
            success:false,
            message:error.message
        });

    }

};


// Get My Profile
const getMyProfile = async (req,res)=>{

    try{

        const userId = req.user.id;


        const teacher = await db.Teacher.findOne({

            where:{
                user_id:userId
            },

            include:[
                {
                    model:db.User,
                    as:"User",
                    attributes:[
                        "id",
                        "full_name",
                        "username",
                        "email",
                        "role"
                    ]
                }
            ]

        });


        if(!teacher){

            return res.status(404).json({
                success:false,
                message:"Teacher profile not found"
            });

        }


        res.json({

            success:true,
            data:teacher

        });


    }catch(error){

        console.log(error);

        res.status(500).json({
            message:error.message
        });

    }

};




module.exports = {

    createTeacher,
    getTeachers,
    updateTeacher,
    deleteTeacher,
    getMyCourses,
    getMyProfile
};