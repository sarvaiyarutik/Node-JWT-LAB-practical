import express from "express";
import userController from "../controller/user.controller.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/add", userController.add);

router.get("/AllUser", userController.getAllUser);

router.post("/Login", userController.login);

router.get("/authLogin", auth, userController.authLogin);

router.delete("/:id", auth, userController.deleteUser);

router.patch("/update/:id", auth, userController.updateUser);

router.get("/logOut", auth, userController.logout);

export default router;