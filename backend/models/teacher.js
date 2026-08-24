module.exports = (sequelize, DataTypes) => {
    const Teacher = sequelize.define('Teacher', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        user_id:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        name: { type: DataTypes.STRING(100), allowNull: false },
        phone: { type: DataTypes.STRING(20), allowNull: true },
        qualification: { type: DataTypes.STRING(100), allowNull: true },
        email: { type: DataTypes.STRING(100), allowNull: true, unique: true },
        salary: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
        joining_date: { type: DataTypes.DATEONLY, allowNull: true }
    }, {
        tableName: 'teachers',
        timestamps: true
    });
    return Teacher;
};