const express = require("express");
const app = express();

const product = require("./product");
const customer = require("./customer");
const employee = require("./employee");
const payment = require("./payment");

app.use("/product", product);
app.use("/customer", customer);
app.use("/employee", employee);
app.use("/payment", payment);

app.listen(3000, () => {
    console.log("Server Running at http://localhost:3000");
});