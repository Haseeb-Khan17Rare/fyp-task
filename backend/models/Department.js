module.exports = (sequelize, DataTypes) => {
    const Department = sequelize.define('Department', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        department_name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        department_code: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        hod_name: {
            type: DataTypes.STRING(100),
            allowNull: true
        }
    }, {
        tableName: 'departments',
        timestamps: false
    });
    return Department;
};