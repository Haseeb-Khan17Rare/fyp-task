'use strict';

module.exports = {

up: async (queryInterface, Sequelize) => {

return queryInterface.createTable('courses', {


id:{
allowNull:false,
autoIncrement:true,
primaryKey:true,
type:Sequelize.INTEGER
},


course_name:{
type:Sequelize.STRING(100),
allowNull:false
},


course_code:{
type:Sequelize.STRING(20),
allowNull:false,
unique:true
},


teacher_id:{
type:Sequelize.INTEGER,
allowNull:true
},


class_id:{
type:Sequelize.INTEGER,
allowNull:false
},


total_marks:{
type:Sequelize.INTEGER,
defaultValue:100
},


status:{
type:Sequelize.BOOLEAN,
defaultValue:true
},


createdAt:{
allowNull:false,
type:Sequelize.DATE,
defaultValue:Sequelize.NOW
},


updatedAt:{
allowNull:false,
type:Sequelize.DATE,
defaultValue:Sequelize.NOW
}



});


},


down: async(queryInterface)=>{

return queryInterface.dropTable('courses');

}


};