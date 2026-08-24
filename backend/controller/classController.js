const db = require("../models");
const { StatusCodes } = require("http-status-codes");


// CREATE CLASS
const createClass = async (req, res) => {
    try {

        const newClass = await db.Class.create(req.body);

        res.status(StatusCodes.CREATED).json({
            success:true,
            message:"Class Created Successfully",
            data:newClass
        });

    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }
};



// GET ALL CLASSES
const getClasses = async (req,res)=>{
    try{

        const classes = await db.Class.findAll();

        res.status(200).json({

            success:true,
            message:"Classes fetched successfully",
            data:classes

        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }
};



// UPDATE CLASS
const updateClass = async(req,res)=>{

    try{

        const {id}=req.params;


        const classData = await db.Class.findByPk(id);


        if(!classData){

            return res.status(404).json({
                message:"Class not found"
            });

        }


        await classData.update(req.body);


        res.json({

            success:true,
            message:"Class Updated Successfully",
            data:classData

        });



    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



// DELETE CLASS
const deleteClass = async(req,res)=>{

    try{

        const {id}=req.params;


        const classData = await db.Class.findByPk(id);


        if(!classData){

            return res.status(404).json({
                message:"Class not found"
            });

        }


        await classData.destroy();


        res.json({

            success:true,
            message:"Class Deleted Successfully"

        });



    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



module.exports = {

    createClass,
    getClasses,
    updateClass,
    deleteClass

};