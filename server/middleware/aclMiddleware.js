const ACL = require("../config/acl");

module.exports = function checkAccess(resource, action) {
  return (req, res, next) => {
    const role = req.user.role;

    const permissions = ACL[role]?.[resource];

    if (!permissions || !permissions.includes(action)) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    next();
  };
};
