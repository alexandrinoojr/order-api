const Order = require("../models/order");
const Item = require("../models/item");
const { mapOrder } = require("../utils/mapper");

class OrderService {

  async createOrder(data) {

    const mapped = mapOrder(data);

    const order = await Order.create({
      orderId: mapped.orderId,
      value: mapped.value,
      creationDate: mapped.creationDate
    });

    const items = mapped.items.map(item => ({
      ...item,
      orderId: mapped.orderId
    }));

    await Item.bulkCreate(items);

    return order;
  }

  async getOrder(orderId) {

    return await Order.findByPk(orderId, {
      include: Item
    });

  }

  async listOrders() {

    return await Order.findAll({
      include: Item
    });

  }

  async updateOrder(orderId, data) {

    const order = await Order.findByPk(orderId);

    if (!order) {
      throw new Error("Order not found");
    }

    await order.update({
      value: data.valorTotal
    });

    return order;
  }

  async deleteOrder(orderId) {

    await Item.destroy({ where: { orderId } });

    return await Order.destroy({
      where: { orderId }
    });

  }

}

module.exports = new OrderService();