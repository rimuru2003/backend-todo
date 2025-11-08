import { todoschema } from "../model/schema.js";

export const addTodo = async (req, res) => {
  try {
    await todoschema.create(req.body);
    res.redirect("/");
  } catch (error) {
    console.log(error.message);
  }
};

export const loadTodo = async (req, res) => {
  try {
    const todos = await todoschema.find();
    res.render("index", { todos });
  } catch (error) {
    res.status(500).send("Error adding ");
  }
};

export const updateTodo = async (req, res) => {
  try {
    await todoschema.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/");
  } catch (error) {
    res.status(500).send("Error updating");
  }
};

export const deleateTodo = async (req, res) => {
  try {
    await todoschema.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (error) {
    res.status(500).send("Error deleating");
  }
};
