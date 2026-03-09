function mapOrder(requestBody) {

  return {
    orderId: requestBody.numeroPedido,
    value: requestBody.valorTotal,
    creationDate: new Date(requestBody.dataCriacao),
    items: requestBody.items.map(item => ({
      productId: Number(item.idItem),
      quantity: item.quantidadeItem,
      price: item.valorItem
    }))
  }

}

module.exports = { mapOrder };