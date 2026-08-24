module.exports = (sequelize, DataTypes) => {
    const Course = sequelize.define("Course", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        course_name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        course_code: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        department_id: {
            type: DataTypes.INTEGER,
            allowNull: true // Agar department lazmi nahi hai toh true rakhein
        },
        teacher_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        class_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        total_marks: {
            type: DataTypes.INTEGER,
            defaultValue: 100
        },
        status: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    }, {
        tableName: "courses",
        timestamps: true
    });

    return Course;
};