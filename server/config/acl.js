const ACL = {
  ADMIN: {
    users: ["read", "write"],
    accounts: ["read"],
    transactions: ["read"]
  },
  CUSTOMER: {
    users: [],
    accounts: ["read", "write"],
    transactions: ["read", "write"]
  },
  AUDITOR: {
    users: [],
    accounts: [],
    transactions: ["read"]
  }
};

module.exports = ACL;
