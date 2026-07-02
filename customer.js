const express = require("express");
const router = express.Router();

const customers=[
{id:"C101",name:"Vikas",address:"KR Puram",phone:"88776655"},
{id:"C102",name:"Rahul",address:"Whitefield",phone:"99887766"},
{id:"C103",name:"Priya",address:"Indiranagar",phone:"98765432"},
{id:"C104",name:"Anjali",address:"BTM",phone:"91234567"},
{id:"C105",name:"Rohit",address:"HSR",phone:"99881234"},
{id:"C106",name:"Sneha",address:"Jayanagar",phone:"90001122"},
{id:"C107",name:"Deepak",address:"Mysore",phone:"91112233"},
{id:"C108",name:"Kiran",address:"Mandya",phone:"92223344"},
{id:"C109",name:"Ramesh",address:"Tumkur",phone:"93334455"},
{id:"C110",name:"Harsha",address:"Hubli",phone:"94445566"}
];

router.get("/",(req,res)=>{
res.json(customers);
});

module.exports=router;