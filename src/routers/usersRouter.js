const Router = require("express");
const usersController = require("../controllers/usersController");
// const personalController = require("../controllers/personalController");
// const employeeController = require("../controllers/employeeController");
const router = new Router();

// *API (.../api/v1/auth/users/...)

//* USER
router.get("/get_all", usersController.getUsers);
// router.get("/get_one:uid") // получение данных пользователя по UID
router.post("/registration", usersController.registrationUser);
router.post("/login", usersController.loginUser);
// router.get("/unlogin:uid") // выход из системы

//* GROUP
// router.get("/group"); // получение данных группы
// router.post("/group"); // создание группы
// router.put("/group"); // обновление группы
// router.delete("/group"); // удаление группы

module.exports = router;
