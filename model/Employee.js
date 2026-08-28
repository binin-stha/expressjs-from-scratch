const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const employeeSchema = new Schema({
  firstname: {
    type: string,
    require: true,
  },
  lastname: {
    type: string,
    require: true,
  },
});

module.exports = mongoose.model("Employee", employeeSchema);
