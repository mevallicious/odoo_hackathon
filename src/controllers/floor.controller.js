import floorModel from "../models/floor.model.js";
import tableModel from "../models/table.model.js";


export async function createFloor(req, res) {
    const { name } = req.body;
    const floor = await floorModel.create({ name });
    res.status(201).json(floor);
}


export async function createTable(req, res) {
    const { tableNumber, capacity, floorId } = req.body;
    const table = await tableModel.create({ 
        tableNumber, 
        capacity, 
        floor: floorId 
    });
    res.status(201).json(table);
}


export async function getFullLayout(req, res) {
    try {
        const layout = await floorModel.aggregate([
            {
                $lookup: {
                    from: "tables",
                    localField: "_id",
                    foreignField: "floor",
                    as: "tables"
                }
            }
        ]);
        res.status(200).json(layout);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}