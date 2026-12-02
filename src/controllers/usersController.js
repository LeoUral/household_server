const { nanoid } = require("nanoid");
require("dotenv").config();
const crypto = require("crypto");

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

      user._id = nanoid(); // UID - пользовтаеля
      user.createdAt = Date.now();

      // todo: create password in to crypto
      const salt = crypto.randomBytes(16).toString("hex");
      const key = crypto.scryptSync(user.password, salt, 64).toString("hex");
      user.password = `${salt}:${key}`;

      const result = await db.collection("users").insertOne(user);

      res.json(result);
    } catch (err) {
      console.log(`ERROR: `, err);
      // res.json({ result: false });
      res.status(409).json({ result: false });
    }
  }

  /**
   * Проверка пользователя при входе
   * @param {*} req
   * @param {*} res
   */
  async loginUser(req, res) {
    try {
      const db = req.db;
      const { loginData } = req.body;

      console.log(`LOGIN data: `, loginData); // test

      if (!loginData.email || !loginData.password)
        throw new Error("Не указан email или пароль пользовтаеля");

      const email = loginData.email.trim().toLowerCase();
      const user = await db.collection("users").findOne({ email });
      if (!user) throw new Error("Нет данных указанного пользователя");

      // *: проверка пароля
      function verifyPassword(password, stored) {
        const [salt, key] = stored.split(":");
        const hashedBuffer = crypto.scryptSync(password, salt, 64);
        const keyBuffer = Buffer.from(key, "hex");
        return crypto.timingSafeEqual(hashedBuffer, keyBuffer);
      }

      const resultVerify = await verifyPassword(
        loginData.password,
        user.password,
      );

      if (!resultVerify) throw new Error("Не верный пароль или почта");

      // todo: если все ок, то создать сессионные куки и передать в браузер
      const token = nanoid();
      const session = {
        _id: nanoid(),
        token,
        email,
        createdAt: Date.now(),
        expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
      };
      const result = await db.collection("sessions").insertOne(session);

      // * ставим HttpOnly cookie
      res.cookie("household", token, {
        httpOnly: true, // недоступна из JS (document.cookie)
        secure: process.env.NODE_ENV === "production", // только по HTTPS
        sameSite: "lax", // защита от CSRF; "none" требует secure: true
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 дней (мс)
        path: "/",
        // domain: "yourdomain.com",             // по умолчанию — текущий хост
      });

      res.json({ result: resultVerify });
    } catch (err) {
      console.log(`ERROR: `, err);
      res.status(401).json({ result: false });
    }
  }
}

module.exports = new UserController();
