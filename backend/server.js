const db = require("./models/index"); 

const test = async () => {
    try {
        // 1. Sync the DB 
        await db.initDB();

        // 2. Safely grab your models
        const { Student, Teacher, ClassModel, Course, Exam, Attendance, Department } = db;

        // 3. Create Student using Sequelize Model
        const student = await Student.create({
            first_name: "kamran",
            last_name: "Khan",
            father_name: "kamran Khan",
            gender: "Male",
            phone: "03001234567",
            email: "Kamran@gmail.com",
            address: "Abbottabad"
        });
        console.log("🟢 Student Created successfully!");

        // 4. Create Teacher using Sequelize Model
        const teacher = await Teacher.create({
            name: "Mr Ahmad",
            qualification: "MSc Math",
            phone: "03111111111",
            email: "ahmad12@gmail.com",
            salary: '20000',
            joining_date: "2024-03-20"
        });
        console.log("🟢 Teacher Created successfully!");

        // 5. Create Class using your CUSTOM raw SQL function
        const newClass = await ClassModel.createClass({
            class_name: "10",
            section: "A"
        });
        console.log("🟢 Class Created successfully!");

        // 6. Create Course using Sequelize Model
        const newCourse = await Course.create({
            course_name: "Mathematics",
            course_code: "MTH101",
            teacher_id: teacher.id || 3, 
            class_id: newClass.id,
            total_marks: 100
        });
        console.log("🟢 Course Created successfully!");

        // 7. Create Exam (Use .createExam if it's like ClassModel, or .create if standard Sequelize)
        // Adjusting to whatever method Exam uses:
        const exam = await Exam.createExam ? await Exam.createExam({
            exam_name: "Final Term",
            exam_date: "2026-07-20",
            class_id: newClass.id,
            total_marks: 4.00
        }) : await Exam.create({
            exam_name: "Final Term",
            exam_date: "2026-07-20",
            class_id: newClass.id,
            total_marks: 4.00
        });
        console.log("🟢 Exam Created successfully!");
        
        // 8. Create Attendance using Sequelize Model
        const attendance = await Attendance.create({
            student_id: student.id,
            class_id: newClass.id,
            attendance_date: "2026-07-13",
            status: "Present"
        });
        console.log("🟢 Attendance Created successfully!");

        // 9. Create Department using Sequelize Model
        const department = await Department.create({
            department_name: 'Electrical Engineering',
            department_code: 'EE_102',
            hod_name: 'Dr Imran'
        });
        console.log("🟢 Department Created successfully!");

    } catch (error) {
        console.error("❌ Something went wrong during testing:", error);
    }
};

test();
