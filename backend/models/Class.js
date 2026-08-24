module.exports = (sequelize, DataTypes) => {

    const Class = sequelize.define("Class", {

        id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true,
            allowNull:false
        },

        class_name:{
            type:DataTypes.STRING(100),
            allowNull:false
        },

        section:{
            type:DataTypes.STRING(50),
            allowNull:false
        }

    },{
        tableName:"classes",
        timestamps:false
    });


    return Class;

};