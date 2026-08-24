const db = require("../models");


// Create Attendance

const createattendance = async (req,res)=>{

    try{

        console.log("BODY:",req.body);


        const newAttendance = await db.Attendance.create(
            req.body
        );


        return res.status(201).json({

            success:true,
            data:newAttendance

        });



    }catch(error){


        console.log("Error creating attendance:",error);


        return res.status(500).json({

            success:false,
            error:error.message

        });

    }

};





// Get All Attendance

const getattendances = async(req,res)=>{
    try{

        console.log("Attendance Associations:", db.Attendance.associations);
        
        const attendances = await db.Attendance.findAll({
            include:[
                {
                    model: db.Student,
                    attributes:[
                        "id",
                        "first_name",
                        "last_name"
                    ]
                },
                {
                    model: db.Class,
                    attributes:[
                        "id",
                        "class_name",
                        "section"
                    ]
                }
            ]
        });


        return res.status(200).json({
            success:true,
            data:attendances
        });


    }catch(error){

        console.log("Fetch attendance error:", error);

        return res.status(500).json({
            success:false,
            error:error.message
        });

    }
};


// Update Attendance

const updateAttendance = async(req,res)=>{

    try{


        const id = req.params.id;


        const attendance = await db.Attendance.findByPk(id);



        if(!attendance){

            return res.status(404).json({

                success:false,
                error:"Attendance not found"

            });

        }



        await attendance.update(req.body);



        return res.status(200).json({

            success:true,
            data:attendance

        });



    }catch(error){


        console.log(error);


        return res.status(500).json({

            success:false,
            error:error.message

        });


    }

};






// Delete Attendance

const deleteAttendance = async(req,res)=>{

    try{


        const id = req.params.id;


        const attendance = await db.Attendance.findByPk(id);



        if(!attendance){

            return res.status(404).json({

                success:false,
                error:"Attendance not found"

            });

        }



        await attendance.destroy();



        return res.status(200).json({

            success:true,
            message:"Attendance deleted"

        });



    }catch(error){


        console.log(error);


        return res.status(500).json({

            success:false,
            error:error.message

        });


    }

};


const getStudentAttendance = async(req,res)=>{

    try{

        const {id} = req.params;

        const attendance = await db.Attendance.findAll({

            where:{
                student_id:id
            },

            include:[
                {
                    model:db.Class,
                    attributes:[
                        "class_name",
                        "section"
                    ]
                }
            ]

        });


        res.status(200).json({
            success:true,
            data:attendance
        });


    }catch(error){

        res.status(500).json({
            success:false,
            error:error.message
        });

    }

};




module.exports = {

    createattendance,
    getattendances,
    updateAttendance,
    deleteAttendance,
    getStudentAttendance,

};