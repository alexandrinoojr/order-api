require("dotenv").config();
const app = require("./src/app");
const sequelize = require("./src/config/database");


const PORT = process.env.PORT || 3000;

async function start() {

  try {

    await sequelize.authenticate();
    console.log("SQL Server connected");

    await sequelize.sync();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {

    console.error("Database connection error:", error);

  }

}

start();