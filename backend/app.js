const express = require("express");
const sequelize = require("./config/db");
const cors = require("cors");
const { initDB } = require("./models");

const authRoutes = require("./routes/authRoute");
const examRoute = require("./routes/examRoute");
const teacherRoute = require("./routes/teacherRoute");
const attendanceRoute = require("./routes/attendanceRoute");
const classRoute = require("./routes/classRoute");
const courseRoute = require("./routes/courseRoute");
const departmentRoute = require("./routes/deptRoute");
const profileRoute = require("./routes/profileRoute");
const sessionRoute = require("./routes/sessionRoute");
const resultRoute = require("./routes/resultRoute");
const studentRoute = require("./routes/studentRoute");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger/swagger");

const app = express();

app.use(express.json());
app.use(express.static("public"));

// Open CORS for all origins (Mobile App, Swagger & Next.js compatibility)
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

// Routes
app.use("/auth", authRoutes);
app.use("/exam", examRoute);
app.use("/teacher", teacherRoute);
app.use("/attendance", attendanceRoute);
app.use("/class", classRoute);
app.use("/course", courseRoute);
app.use("/department", departmentRoute);
app.use("/profile", profileRoute);
app.use("/result", resultRoute);
app.use("/session", sessionRoute);
app.use("/student", studentRoute);

// Database Connection & Server Startup
sequelize.authenticate()
.then(() => {
    console.log("Database Connected");
    return sequelize.sync({ alter: true });
})
.then(() => {
    console.log("Database synchronized successfully with { alter: true }");
    
    return initDB();
})
.then(() => {
    app.listen(4000, "0.0.0.0", () => {
        console.log("Server running on port 4000 (accessible via network & 0.0.0.0)");
    });
})
.catch(err => {
    console.log("Database connection or sync error:", err);
});