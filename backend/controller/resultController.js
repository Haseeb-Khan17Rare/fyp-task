const db = require("../models");

const {
    Result,
    Student,
    Exam
} = db;

const { StatusCodes } = require("http-status-codes");


// Create Result
const createResult = async (req, res) => {

    try {

        const newResult = await Result.create(req.body);

        res.status(StatusCodes.CREATED).json({

            message:"Result Created Successfully",

            data:newResult

        });


    } catch(error){

        console.error("CREATE RESULT ERROR:", error);

        res.status(500).json({
            message:error.message
        });

    }

};




// Get All Results
const getResults = async(req,res)=>{

    try{

        
        const results = await Result.findAll({

            include:[

                {
                    model:Student,
                    as:"Student",

                    attributes:[
                        "id",
                        "first_name",
                        "last_name"
                    ]

                },


                {
                    model:Exam,
                    as:"Exam",

                    attributes:[
                        "id",
                        "exam_name",
                        "exam_date",
                        "total_marks"
                    ]

                }

            ]

        });


        res.status(200).json(results);



    }catch(error){

        console.log("GET RESULTS ERROR:",error);


        res.status(500).json({
            message:error.message
        });

    }

};






// Teacher Results
// Teacher Results
const getTeacherResults = async(req,res)=>{

    try{

        const teacherUserId = req.user.id;

        console.log("TEACHER USER ID:", teacherUserId);


        // Check all results in database
        const allResults = await db.Result.findAll();

        console.log("ALL RESULTS DATABASE:", allResults);



        const teacher = await db.Teacher.findOne({

            where:{
                user_id: teacherUserId
            }

        });


        console.log("TEACHER:", teacher);



        if(!teacher){

            return res.status(404).json({

                message:"Teacher not found"

            });

        }



        const courses = await db.Course.findAll({

            where:{
                teacher_id: teacher.id
            },

            attributes:["id"]

        });



        const courseIds = courses.map(

            c => c.id

        );


        console.log("COURSE IDS:", courseIds);



        const results = await db.Result.findAll({

            include:[
                {
                    model:db.Exam,
                    as:"Exam"
                },
                {
                    model:db.Student,
                    as:"Student"
                }
            ]
        
        });
        
        console.log("ALL TEACHER TEST RESULTS:", results);



        console.log("TEACHER RESULTS:", results);



        return res.json({

            success:true,

            data:results

        });



    }catch(error){


        console.log("RESULT ERROR:", error);


        res.status(500).json({

            message:error.message

        });


    }

};







// Update Result
const updateResult = async(req,res)=>{

    try{


        const {id}=req.params;



        const [updated] = await Result.update(

            req.body,

            {
                where:{
                    id:id
                }
            }

        );



        if(updated){

            const updatedResult = await Result.findByPk(id);


            return res.status(200).json({

                message:"Result Updated Successfully",

                data:updatedResult

            });

        }



        throw new Error("Result not found");



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};






// Delete Result
const deleteResult = async(req,res)=>{

    try{


        const {id}=req.params;



        const deleted = await Result.destroy({

            where:{
                id:id
            }

        });



        if(deleted){

            return res.status(200).json({

                message:"Result Deleted Successfully"

            });

        }



        throw new Error("Result not found");



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }

};





module.exports={

    createResult,

    getResults,

    getTeacherResults,

    updateResult,

    deleteResult

};