module.exports = (sequelize, DataTypes) => {
    const Attendance = sequelize.define('Attendance', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        student_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        class_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        attendance_date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        status: { // Ye raha status column
            type: DataTypes.STRING(20),
            allowNull: false
        }
    }, {
        tableName: 'attendance',
        timestamps: false
    });
    return Attendance;
};