import medicineModel from "../models/medicineModel.js";
import fs from "fs";

const addMedicine = async (req, res) => {
    try {
        const image_filename = req.file.filename;

        const medicine = new medicineModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            image: image_filename,
            category: req.body.category
        });

        await medicine.save();

        res.json({ success: true, message: "Medicine added successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

const listMedicines = async (req, res) => {
    try {
        const medicines = await medicineModel.find({});
        res.json({ success: true, medicines });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

const removeMedicine = async (req, res) => {
    try {
        const medicine = await medicineModel.findById(req.body.id);

        fs.unlink(`uploads/${medicine.image}`, () => {});

        await medicineModel.findByIdAndDelete(req.body.id);

        res.json({ success: true, message: "Medicine Removed" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

export { addMedicine, listMedicines, removeMedicine };
