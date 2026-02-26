import express from "express";
import { addMedicine, listMedicines, removeMedicine } from "../controllers/medicineController.js";
import multer from "multer";

const medicineRouter = express.Router();

const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});

const upload = multer({ storage });

medicineRouter.post("/add", upload.single("image"), addMedicine);
medicineRouter.get("/list", listMedicines);
medicineRouter.post("/remove", removeMedicine);

export default medicineRouter;
