const Task = require("../models/taskModel");

exports.createTask = async (req, res) => {
  const { title, description, priority } = req.body;

  const task = await Task.create({
    title,
    description,
    priority,
    userId: req.user.id,
  });

  res.status(201).json(task);
};

exports.getTasks = async (req, res) => {
  const tasks = await Task.findAll({
    where: { userId: req.user.id },
  });

  res.json(tasks);
};

exports.updateTask = async (req, res) => {
  const task = await Task.findByPk(req.params.id);

  if (!task || task.userId !== req.user.id) {
    return res.status(404).json({ message: "Task not found" });
  }

  await task.update(req.body);
  res.json(task);
};

exports.deleteTask = async (req, res) => {
  const task = await Task.findByPk(req.params.id);

  if (!task || task.userId !== req.user.id) {
    return res.status(404).json({ message: "Task not found" });
  }

  await task.destroy();
  res.json({ message: "Task deleted" });
};
exports.getTaskStats = async (req, res) => {
  const total = await Task.count({ where: { userId: req.user.id } });
  const completed = await Task.count({
    where: { userId: req.user.id, status: "completed" },
  });

  res.json({
    total,
    completed,
    pending: total - completed,
  });
};
exports.getTaskStats = async (req, res) => {
  const total = await Task.count({
    where: { userId: req.user.id },
  });

  const completed = await Task.count({
    where: { userId: req.user.id, status: "completed" },
  });

  res.json({
    total,
    completed,
    pending: total - completed,
  });
  console.log("REQ USER:", req.user);

};


