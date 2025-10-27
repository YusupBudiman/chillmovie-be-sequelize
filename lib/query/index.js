const { buildPagination } = require("./pagination");
const { buildSort } = require("./sort");
const { buildFilter } = require("./filter");

function buildQueryOptions(
  query,
  searchableFields = [],
  defaultSort = "createdAt"
) {
  const where = buildFilter(query, searchableFields);
  const order = buildSort(query, defaultSort);
  const { limit, offset, page, size } = buildPagination(query);
  return { where, order, limit, offset, page, size };
}

module.exports = {
  buildPagination,
  buildSort,
  buildFilter,
  buildQueryOptions,
};
