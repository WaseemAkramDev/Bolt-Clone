import { Router } from "express";
import { getTemplate } from "../controllers/chat.controller";

const router = Router();

router.post("/template", getTemplate);

export default router;
