const express=require("express");
const router=express.Router();

const payments=[
{billNo:"B101",amount:1560,date:"01-07-2026"},
{billNo:"B102",amount:980,date:"02-07-2026"},
{billNo:"B103",amount:450,date:"03-07-2026"},
{billNo:"B104",amount:2100,date:"04-07-2026"},
{billNo:"B105",amount:760,date:"05-07-2026"},
{billNo:"B106",amount:1250,date:"06-07-2026"},
{billNo:"B107",amount:320,date:"07-07-2026"},
{billNo:"B108",amount:870,date:"08-07-2026"},
{billNo:"B109",amount:660,date:"09-07-2026"},
{billNo:"B110",amount:1100,date:"10-07-2026"}
];

router.get("/",(req,res)=>{
res.json(payments);
});

module.exports=router;