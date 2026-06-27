const app=require("./index.js");
const dotenv=require("dotenv");
dotenv.config({path:"./.config.env"});
console.log("process.env.PORT",process.env.PORT);

app.listen(process.env.PORT_NO, () => {
  console.log("Server running on " + process.env.PORT_NO  );
});