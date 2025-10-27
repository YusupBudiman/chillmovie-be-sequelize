require("dotenv").config();
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.PG_DATABASE,
  process.env.PG_USERNAME,
  process.env.PG_PASSWORD,
  {
    host: process.env.PG_HOST,
    dialect: "postgres",
    port: process.env.PG_PORT || 5432,
    logging: false,
  }
);

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Koneksi ke database berhasil!");
  } catch (err) {
    console.error("❌ Gagal konek ke database:");
    console.error(err);
  } finally {
    await sequelize.close();
  }
})();
