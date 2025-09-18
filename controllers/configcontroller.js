const repository = require("../Repository");

exports.getAllConfigs = async (req, res) => {
  try {
    const data = await repository.readAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getConfigById = async (req, res) => {
  try {
    const data = await repository.findById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createConfig = async (req, res) => {
  try {
    const result = await repository.insert(req.body);
    res.json({ message: "Config inserted", result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateIsActive = async (req, res) => {
  try {
    const result = await repository.setIsActive(req.params.id, req.body.isActive);
    res.json({ message: "isActive updated", result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
