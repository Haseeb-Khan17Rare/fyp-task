const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");


// ======================
// Initialize Models
// ======================

const User = require("./User")(sequelize, DataTypes);
const Student = require("./Student")(sequelize, DataTypes);
const Teacher = require("./teacher")(sequelize, DataTypes);
const Course = require("./Course")(sequelize, DataTypes);
const Attendance = require("./Attendance")(sequelize, DataTypes);
const Department = require("./Department")(sequelize, DataTypes);
const Class = require("./Class")(sequelize, DataTypes);
const Exam = require("./Exam")(sequelize, DataTypes);
const Result = require("./Result")(sequelize, DataTypes);
const Profile = require("./Profile")(sequelize, DataTypes);


// ======================
// Associations
// ======================


// User - Student

User.hasOne(Student, {
    foreignKey: "user_id",
    as: "Student"
});

Student.belongsTo(User, {
    foreignKey: "user_id",
    as: "User"
});


// User - Teacher

User.hasOne(Teacher, {
    foreignKey: "user_id",
    as: "Teacher"
});

Teacher.belongsTo(User, {
    foreignKey: "user_id",
    as: "User"
});


// User - Profile

User.hasOne(Profile, {
    foreignKey: "user_id",
    as: "Profile"
});

Profile.belongsTo(User, {
    foreignKey: "user_id",
    as: "User"
});


// Department - Course

Department.hasMany(Course, {
    foreignKey: "department_id",
    as: "Courses"
});

Course.belongsTo(Department, {
    foreignKey: "department_id",
    as: "Department"
});


// Teacher - Course

Teacher.hasMany(Course, {
    foreignKey: "teacher_id",
    as: "Courses"
});

Course.belongsTo(Teacher, {
    foreignKey: "teacher_id",
    as: "Teacher"
});


// Class - Student

Class.hasMany(Student, {
    foreignKey: "class_id",
    as: "Students"
});

Student.belongsTo(Class, {
    foreignKey: "class_id",
    as: "Class"
});


// Class - Attendance

Class.hasMany(Attendance, {
    foreignKey: "class_id",
    as: "Attendances"
});

Attendance.belongsTo(Class, {
    foreignKey: "class_id",
    as: "Class"
});


// Student - Attendance

Student.hasMany(Attendance, {
    foreignKey: "student_id",
    as: "Attendances"
});

Attendance.belongsTo(Student, {
    foreignKey: "student_id",
    as: "Student"
});


// Class - Course

Class.hasMany(Course, {
    foreignKey: "class_id",
    as: "Courses"
});

Course.belongsTo(Class, {
    foreignKey: "class_id",
    as: "Class"
});


// Class - Exam

Class.hasMany(Exam, {
    foreignKey: "class_id",
    as: "Exams"
});

Exam.belongsTo(Class, {
    foreignKey: "class_id",
    as: "Class"
});


// Course - Exam

Course.hasMany(Exam, {
    foreignKey: "course_id",
    as: "Exams"
});

Exam.belongsTo(Course, {
    foreignKey: "course_id",
    as: "Course"
});


// Student - Result

Student.hasMany(Result, {
    foreignKey: "student_id",
    as: "Results"
});

Result.belongsTo(Student, {
    foreignKey: "student_id",
    as: "Student"
});


// Exam - Result

Exam.hasMany(Result, {
    foreignKey: "exam_id",
    as: "Results"
});

Result.belongsTo(Exam, {
    foreignKey: "exam_id",
    as: "Exam"
});




// ======================
// Database Initialization
// ======================

const initDB = async () => {

    try {

        await sequelize.authenticate();

        console.log("Database Connected");

        await sequelize.sync();

        console.log("Tables Updated");


    } catch(error){

        console.log(
            "Database Connection Error:",
            error
        );

    }

};



module.exports = {

    sequelize,
    initDB,

    User,
    Student,
    Teacher,
    Course,
    Attendance,
    Department,
    Class,
    Exam,
    Result,
    Profile

};