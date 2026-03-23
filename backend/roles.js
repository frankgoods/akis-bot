const mongoose = require("mongoose");

const rolesSchema = new mongoose.Schema({
  telegramId: {
    type: String,
    required: true,
    unique: true,
  },
  type: {
    type: [String], // admin, agent, seller, noob
    required: true,
  },
});

module.exports = mongoose.model("Permission", permissionSchema);
