module.exports = (sequelize, DataTypes) => {

    const Student = sequelize.define('Student', {

        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        user_id:{
            type:DataTypes.INTEGER,
            allowNull:true
        },
        first_name: {
            type: DataTypes.STRING(50),
            allowNull: false
        },

        last_name: {
            type: DataTypes.STRING(50),
            allowNull: false
        },

        father_name: {
            type: DataTypes.STRING(50),
            allowNull: false
        },

        gender: { 
            type: DataTypes.ENUM('Male', 'Female', 'Other'), 
            allowNull: false 
        },

        phone: {
            type: DataTypes.STRING(20),
            allowNull: true
        },

        email: {
            type: DataTypes.STRING(100),
            allowNull: true
        },

        address: {
            type: DataTypes.STRING(255),
            allowNull: true
        },


        // New Field
        class_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }


    }, {

        tableName: 'students',
        timestamps: false

    });


    return Student;

};