const { nanoid } = require("nanoid");

require("dotenv").config();

/**
 * Контроллер работы с User
 */
class UserController {
  // методы обработки запросов

  /**
   * Метод, получение все пользователей
   * @param {*} req
   * @param {*} res
   */
  async getUsers(req, res) {
    try {
      console.log(`GET ALL USERS`); // test

      const db = req.db;

      const data = await db.collection("users").find({}).toArray();
      console.log(data); // test

      res.json(data);
    } catch (err) {
      console.log(`ERROR: `, err);
      res.json([]);
    }
  }

  /**
   * Регистрация нового пользователя
   * @param {*} req
   * @param {*} res
   * "user": {
    "_id": "12345asdfg",
    "name": "User One",
    "email": "userOne@mail-rt.ru"}
   */
  async registrationUser(req, res) {
    try {
      const db = req.db;
      const { user } = req.body;

      console.log(`USER data::: `, user); // test

      const checkResult = await db
        .collection("users")
        .findOne({ email: user.email });

      if (checkResult) {
        throw new Error("Пользователь с таким email уже существует.");
      }

      // todo: create password in to ECRIPT

      const result = await db.collection("users").insertOne(user);

      res.json(result);
    } catch (err) {
      console.log(`ERROR: `, err);
      res.json({ result: false });
    }
  }

  async loginUser(req, res) {
    try {
      const db = req.db;
      const { loginData } = req.body;

      console.log(`LOGIN data: `, loginData); // test
      // todo: получение токена
      // todo: проверка пароля

      res.json({ result: true });
    } catch (err) {
      console.log(`ERROR: `, err);
      res.json({ result: false });
    }
  }
}

module.exports = new UserController();
