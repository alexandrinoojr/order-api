const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Order = require("./order");

const Item = sequelize.define("Item", {
  productId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
}, {
  tableName: "Items",
  timestamps: false
});

Order.hasMany(Item, { foreignKey: "orderId" });
Item.belongsTo(Order, { foreignKey: "orderId" });

module.exports = Item;