const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Exam = sequelize.define('Exam', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        exam_name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        exam_date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        course_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        class_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        total_marks: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: 'exams',
        timestamps: true, // agar aapke table mein createdAt/updatedAt columns hain
        underscored: true
    });

    return Exam;
};