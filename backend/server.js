const express = require('express');
const path = require('path');
const logger = require('morgan');
const cors = require("cors");

const app = express();
const port = 4000

const taskRouter = require("./routes/taskRoute.js");

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const origins = ["http://localhost:3000"];

app.use(
    cors({
        origin: origins,
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
        credentials: true,
    })
);

app.get("/",(req,res)=>{
    res.status(200).json({success: true})
});

app.use("/api", taskRouter);

app.listen(port, () => {
  console.log(`task-manager backend is listening on port ${port}`)
})

module.exports = app;