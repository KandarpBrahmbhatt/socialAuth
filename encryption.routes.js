import express from "express";
import { encrypt, decrypt } from "../controller/encryption.controller.js";

const cryptoRoutes = express.Router();

cryptoRoutes.post("/encrypt", encrypt);
cryptoRoutes.post("/decrypt", decrypt);

export default cryptoRoutes;