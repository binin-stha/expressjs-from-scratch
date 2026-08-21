const fsPromises = require("fs").promises;
const path = require("path");

const data = {
  employees: require("../model/employees.json"),
  setEmployees: function (newEmployees) {
    this.employees = newEmployees;
  },
};

const updateFile = async (content) => {
  try {
    await fsPromises.writeFile(
      path.join(__dirname, "..", "model", "employees.json"),
      JSON.stringify(content),
      console.log("file updated successfully."),
    );
  } catch (err) {
    console.log(err.message);
  }
};

const getAllEmployees = (req, res) => {
  res.json(data.employees);
};

const createNewEmployee = async (req, res) => {
  // give that employee an id
  const id = data.employees?.length
    ? data.employees[data.employees.length - 1].id + 1
    : 1;
  // take the value from the request body
  const firstName = req.body.firstName;
  const lastName = req.body.lastName;
  //    const {firstName, lastName} = req.body.param;
  const newEmployee = { id, firstName, lastName };

  if (!newEmployee.firstName || !newEmployee.lastName) {
    return res
      .status(400)
      .json({ "message:": "First and last names are required." });
  }
  data.setEmployees([...data.employees, newEmployee]);
  updateFile(data.employees);
  res.status(201).json(data.employees[data.employees.length - 1]);
};

const updateEmployee = async (req, res) => {
  // recieve the id from the body to update the correct employee inside our collection of employees objects
  const id = parseInt(req.body.id);
  const employee = data.employees.filter((emp) => {
    return emp.id === id;
  });
  console.log(employee);
  if (!employee[0]) {
    res.send(`Employee with id: ${id} does not exist.`);
  } else {
    employee[0].firstName =
      req.body.firstName !== "" && req.body.firstName !== employee[0].firstName
        ? req.body.firstName
        : employee[0].firstName;
    employee[0].lastName =
      req.body.lasstName !== "" && req.body.lastName !== employee[0].lastName
        ? req.body.lastName
        : employee[0].lastName;
    console.log(employee);
    data.employees.splice(id - 1, 1, ...employee); // i will change this logic so that the updated employee would go at the bottom

    updateFile(data.employees);
    res.status(201).json(employee);
  }
};

const deleteEmployee = (req, res) => {
  const employee = data.employees.find(
    (emp) => emp.id === parseInt(req.body.id),
  );
  if (!employee) {
    return res
      .status(400)
      .json({ message: `Employee ID ${req.body.id} not found.` });
  }
  const filteredArray = data.employees.filter(
    (emp) => emp.id !== parseInt(req.body.id),
  );
  data.setEmployees([...filteredArray]);
  res.json(data.employees);
};

const getEmployee = (req, res) => {
  const employee = data.employees.find(
    (emp) => emp.id === parseInt(req.body.id),
  );
  if (!employee) {
    return res
      .status(400)
      .json({ message: `Employee ID ${req.params.id} not found.` });
  }
  res.json(employee);
};

module.exports = {
  getAllEmployees,
  createNewEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployee,
};
