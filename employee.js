const express=require("express");
const router=express.Router();

const employees=[
{id:"E101",name:"Pooja",address:"Jayanagar",phone:"56565433"},
{id:"E102",name:"Riya",address:"BTM",phone:"98765411"},
{id:"E103",name:"Kiran",address:"HSR",phone:"98765412"},
{id:"E104",name:"Asha",address:"KR Puram",phone:"98765413"},
{id:"E105",name:"Harish",address:"Whitefield",phone:"98765414"},
{id:"E106",name:"Manoj",address:"Electronic City",phone:"98765415"},
{id:"E107",name:"Anu",address:"JP Nagar",phone:"98765416"},
{id:"E108",name:"Vivek",address:"Rajajinagar",phone:"98765417"},
{id:"E109",name:"Sanjay",address:"Hebbal",phone:"98765418"},
{id:"E110",name:"Nisha",address:"Malleshwaram",phone:"98765419"}
];

router.get("/",(req,res)=>{
res.json(employees);
});

module.exports=router;