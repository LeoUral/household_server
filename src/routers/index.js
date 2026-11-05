const Router = require("express");
const router = new Router();
// *: routes
const usersRouter = require("./usersRouter");
const productRouter = require("./productRouter");

//* API ".../api/v1/auth"
router.use("/users", usersRouter);
router.use("/product", productRouter);

module.exports = router;

// todo: настроить работу всех роутеров, контроллеров
