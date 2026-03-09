const orderService = require("../services/orderService");

class OrderController {

  async create(req, res) {

    try {

      const order = await orderService.createOrder(req.body);

      return res.status(201).json(order);

    } catch (err) {

      return res.status(500).json({
        error: err.message
      });

    }

  }

  async get(req, res) {

    const order = await orderService.getOrder(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    return res.json(order);

  }

  async list(req, res) {

    const orders = await orderService.listOrders();

    return res.json(orders);

  }

  async update(req, res) {

    try {

      const order = await orderService.updateOrder(req.params.id, req.body);

      return res.json(order);

    } catch (err) {

      return res.status(404).json({ error: err.message });

    }

  }

  async delete(req, res) {

    await orderService.deleteOrder(req.params.id);

    return res.status(204).send();

  }

}

module.exports = new OrderController();