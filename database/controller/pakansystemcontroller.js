const { Router } = require ("express")
const m$pakan = require("../module/pakan_system")
const response = require("../helper/response")

const pakanSystemController = Router()

// Endpoint untuk update status pakan
pakanSystemController.put("/update", async (req, res) => {
    const update = await m$pakan.updatePakan(req.body)
    response.sendResponse(res, update)
})

// Endpoint untuk create data awal (opsional)
pakanSystemController.post("/create", async (req, res) => {
    const create = await m$pakan.createPakan(req.body)
    response.sendResponse(res, create)
})

// Endpoint untuk get status
pakanSystemController.get("/get", async (req, res) => {
    const get = await m$pakan.getPakan()
    response.sendResponse(res, get)
})

module.exports = pakanSystemController
