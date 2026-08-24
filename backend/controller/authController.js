const { User, Student, Teacher } = require("../models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { StatusCodes } = require("http-status-codes");


// Random password generator
const generateRandomPassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$!";
    let password = "";

    for (let i = 0; i < 8; i++) {
        password += chars.charAt(
            Math.floor(Math.random() * chars.length)
        );
    }

    return password;
};


// ==========================
// PUBLIC REGISTER
// ==========================

const register = async (req, res) => {

    try {

        console.log("REGISTER BODY:", req.body);


        const {
            full_name,
            username,
            email,
            password,
            role,

            father_name,
            phone,
            address,
            gender,
            class_id,

            qualification,
            salary,
            joining_date

        } = req.body;



        const assignedRole =
            role === "teacher"
                ? "teacher"
                : "student";



        const hashedPassword =
            await bcrypt.hash(password, 10);

            console.log("ORIGINAL PASSWORD:", password);
            console.log("HASH:", hashedPassword);

        // Create User
        const user = await User.create({

            full_name,
            username,
            email,
            password_hash: hashedPassword,
            role: assignedRole

        });



        // ==========================
        // STUDENT CREATE
        // ==========================

        if (assignedRole === "student") {


            const nameParts =
                full_name
                ? full_name.trim().split(" ")
                : [];


            const first_name =
                nameParts[0] || "Default";


            const last_name =
                nameParts.length > 1
                ? nameParts.slice(1).join(" ")
                : "Default";



            await Student.create({

                user_id: user.id,

                first_name,

                last_name,

                father_name:
                    father_name || "Not Provided",

                phone:
                    phone || null,

                email:
                    email || null,

                address:
                    address || null,

                gender:
                    gender || "Male",

                class_id:
                    class_id || 1

            });


        }



        // ==========================
        // TEACHER CREATE
        // ==========================

        if (assignedRole === "teacher") {


            await Teacher.create({

                user_id: user.id,

                name:
                    full_name,

                phone:
                    phone || null,

                email:
                    email || null,

                qualification:
                    qualification || null,

                salary:
                    salary || null,

                joining_date:
                    joining_date || null

            });


        }



        return res.status(StatusCodes.CREATED).json({

            success:true,

            message:
                "Registration Successful",

            user:{

                id:user.id,

                username:user.username,

                role:user.role

            }

        });



    } catch(error){


        console.log(
            "REGISTER ERROR:",
            error
        );


        return res.status(500).json({

            success:false,

            message:error.message

        });

    }

};





// ==========================
// ADMIN REGISTER
// ==========================

const adminRegister = async (req,res)=>{

    try {


        const {
            full_name,
            username,
            email,
            password,
            role
        } = req.body;



        const tempPassword =
            password || generateRandomPassword();



        const hashedPassword =
            await bcrypt.hash(tempPassword,10);



        const user = await User.create({

            full_name,

            username:
                username ||
                email.split("@")[0],

            email,

            password_hash:
                hashedPassword,

            role:
                role || "student"

        });



        return res.status(201).json({

            success:true,

            message:
                "User created successfully",

            credentials:{

                email,

                password:tempPassword

            }

        });



    } catch(error){


        console.log(
            "ADMIN REGISTER ERROR:",
            error
        );


        res.status(500).json({

            message:error.message

        });

    }

};





// ==========================
// LOGIN
// ==========================

const login = async(req,res)=>{


    try {

        console.log("LOGIN BODY:", req.body);
        const {
            email,
            password
        } = req.body;



        const allUsers = await User.findAll();
console.log("TOTAL USERS:", allUsers.length);
console.log("USERS DATA:", allUsers.map(u => u.email));


        const user =
            await User.findOne({

                where:{
                    email
                }

            });



        if(!user){

            return res.status(404).json({

                message:"User not found"

            });

        }


        console.log("USER HASH:", user.password_hash);
        const match =
            await bcrypt.compare(
                password,
                user.password_hash
            );
            console.log("PASSWORD MATCH:", match);


        if(!match){

            return res.status(401).json({

                message:"Wrong password"

            });

        }



        let studentId=null;



        if(user.role==="student"){


            const student =
                await Student.findOne({

                    where:{
                        user_id:user.id
                    }

                });


            if(student){

                studentId=student.id;

            }

        }




        const token =
            jwt.sign(

                {
                    id:user.id,

                    studentId,

                    role:user.role

                },

                "secret123",

                {
                    expiresIn:"1h"
                }

            );



        res.json({

            message:"Login Successful",

            token,

            user:{

                id:user.id,

                studentId,

                username:user.username,

                role:user.role

            }

        });



    }catch(error){


        console.log(
            "LOGIN ERROR:",
            error
        );


        res.status(500).json({

            message:error.message

        });

    }

};





module.exports = {

    register,

    adminRegister,

    login

};