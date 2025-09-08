exports.defaultController = (req, res) => {
  res
    .status(200)
    .json({ status: "success", message: "Welcome to Silent shield backend" });
};
