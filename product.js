const express = require("express");
const router = express.Router();

const products = [
{id:"P101",name:"Face Wash",price:760,qty:50},
{id:"P102",name:"Shampoo",price:250,qty:30},
{id:"P103",name:"Soap",price:40,qty:100},
{id:"P104",name:"Toothpaste",price:90,qty:60},
{id:"P105",name:"Milk",price:35,qty:80},
{id:"P106",name:"Rice",price:60,qty:200},
{id:"P107",name:"Sugar",price:45,qty:150},
{id:"P108",name:"Tea Powder",price:120,qty:70},
{id:"P109",name:"Coffee",price:180,qty:55},
{id:"P110",name:"Biscuits",price:30,qty:90}
];

router.get("/",(req,res)=>{
res.json(products);
});

module.exports=router;