const { nanoid } = require("nanoid");
require("dotenv").config();

/**
 * Контроллер работы с Покупками
 */
class ProductController {
  // методы обработки запросов

  /**
   * Создания списка покупок
   * @param {*} req
   * @param {*} res
   */
  async createListProduct(req, res) {
    const db = req.db;
    const { productList } = req.body;
    try {
      res.json({ result: true });
    } catch (err) {
      res.json({ result: false });
    }
  }

  async getListProduct(req, res) {
    console.log(`RUN getListProduct`); // test

    const db = req.db;
    const { id } = req.params;
    console.log(`PARAMS ID: `, id); // test

    try {
      res.json({ result: true });
    } catch (err) {
      res.json({ result: false });
    }
  }
}

module.exports = new ProductController();
