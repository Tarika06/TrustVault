module.exports = (req, res, next) => {
  const role = req.headers["x-user-role"];
  const username = req.headers["x-username"];

  if (!role || !username) {
    return res.status(401).json({
      message: "Missing authentication headers"
    });
  }

  req.user = { role ,
    username
  };
  
  next();
};
