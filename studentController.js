const DB = require("../utils/db-connection");
const Student = require('../models/student');
// using sequelize orm parkage
const addEntries = async (req,res)=>{
  const {firstName,lastName}=req.body;
   const student = await Student.create({
    firstName:firstName,
    lastName:lastName
   });
   res.status(201).send(`student with firstName ${firstName} and lastName ${lastName} created`);

}
// using mysql2 package
// const addEntries = async (req, res) => {
//   try {
//     console.log(req.body);
//     const { name, email } = req.body;
//     const insertQuery = `INSERT INTO students (name, email) VALUES (?,?)`;

//     await DB.execute(insertQuery, [name, email]);
    
//     console.log("New student inserted:",name,email);
//     res
//       .status(200)
//       .send(`student with name ${name} and email ${email} successfully added `);
//   } catch (err) {
//     console.log(err);
//     res.status(500).send("error while inserting value");
//   }
// };

// UPDATE ENTRY WITH SEQUELIZE ORM 
const updateEntry = async (req,res)=>{
  try{
 const {id}  =req.params;
  const {firstName,lastName}= req.body;
  const user= await Student.findByPk(id);
  if(!user){
    return res.status(404).send(`user not found with id ${id}`);

  }
  user.firstName=firstName;
  user.lastName=lastName;
  await user.save();
  res.status(200).send("user updated successfully");
  }
 
 catch(error){
  res.status(500).send("error while updating value");
}
}
// const updateEntry =  (req, res) => {
  
//     const { id } = req.params;
//     const { name,email} = req.body;


//     // validation
//     if (!id || !name || !email) {
//       return res.status(400).send("id, name and email are required");
//     }

//     const updateQuery = `UPDATE students set name=?, email=? where id=?`;
//     DB.execute(updateQuery,[name,email,id],(err,result)=>{
//         if(err){
//             console.log(err.message);
//             res.status(500).send("error while updating value");
//             DB.end();
//             return;
//         }
//         if(result.affectedRows === 0){
//           res.status(404).send(`student  not found with id ${id}   `);
//           return;
//         }
//         res.status(200).send(`student updated name ${name} and email ${email} successfully`);
//         console.log(`student updated with id ${id}`);
//         console.log("user updated successfully");
//     })

// };
// DELETE ENTRY WITH SEQUELIZE ORM
const deleteEntry = async(req,res)=>{
  try{
    const {id}=req.params;
    const user = await Student.findByPk(id);
    if(!user){
      return res.status(404).send(`user not found with id ${id}`);
    }
    await user.destroy();

    res.status(200).send(`user deleted successfully with id ${id}`);

  }catch(error){
    res.status(500).send("error while deleting value",error);
  }
}
// const deleteEntry = (req,res)=>{
//   const {id} = req.params;
  
//   const deleteQuery = `DELETE FROM students where id=?`;
//   DB.execute(deleteQuery,[id],(err,result)=>{
//     if(err){
//             console.log(err.message);
//             res.status(500).send("error while deleting value");
//             DB.end();
//             return;
//         }
//         if(result.affectedRows === 0){
//           res.status(404).send(`student  not found with id ${id}   `);
//           return;
//         }
//         res.status(200).send(`student with id ${id} deleted successfully`);
//         console.log(`student deleted with id ${id}`);
//         console.log("user deleted successfully");

//   })
// }

const getEntriesByid = async(req,res)=>{
  try{
    const {id}=req.params;
    const user =await Student.findByPk(id);
    if(!user){
      return res.status(404).send(`user not found with id ${id}`);
    }
    res.status(200).send(user);
  } catch (error) {
    res.status(500).send("error while fetching user");
  }
}
const getAllEntries =async(req,res)=>{
  try{
    const users =await Student.findAll();
    res.status(200).send(users);
  }catch(error){
    res.status(500).send("error while fetching users");
  }
}
module.exports = {
  addEntries,
  updateEntry,
  getAllEntries,
  deleteEntry,
  getEntriesByid
};
