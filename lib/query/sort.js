function buildSort(query, defaultSort = "createdAt") {
  const { sortBy = defaultSort, order = "DESC" } = query;
  const validOrder = ["ASC", "DESC"];
  const sortOrder = validOrder.includes(order.toUpperCase())
    ? order.toUpperCase()
    : "DESC";

  return [[sortBy, sortOrder]];
}

module.exports = { buildSort };
