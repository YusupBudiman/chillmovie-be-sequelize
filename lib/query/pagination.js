function buildPagination(query) {
  let { page = 1, size = 5 } = query;
  page = parseInt(page);
  size = parseInt(size);
  const limit = size;
  const offset = (page - 1) * size;
  return { limit, offset, page, size };
}

module.exports = { buildPagination };
