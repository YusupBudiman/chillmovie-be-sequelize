const { Op, fn, col, where } = require("sequelize");

function buildFilter(query, searchableFields = []) {
  const filters = {};
  const { search, jenis } = query;

  if (jenis) filters.jenis = jenis;

  if (search && searchableFields.length > 0) {
    const isPostgres = !!Op.iLike;
    const searchCondition = isPostgres
      ? {
          [Op.or]: searchableFields.map((field) => ({
            [field]: { [Op.iLike]: `%${search}%` },
          })),
        }
      : {
          [Op.or]: searchableFields.map((field) =>
            where(fn("LOWER", col(field)), {
              [Op.like]: `%${search.toLowerCase()}%`,
            })
          ),
        };

    Object.assign(filters, searchCondition);
  }

  return filters;
}

module.exports = { buildFilter };
