const { Router } = require("express")
const m$siram = require("../module/penyiraman_system")
const response = require("../helper/response")

const penyiramanSystemController = Router()

// Endpoint untuk update status siram
penyiramanSystemController.put("/update", async (req, res) => {
    const update = await m$siram.updateSiram(req.body)
    response.sendResponse(res, update)
})

// Endpoint untuk create data awal (opsional)
penyiramanSystemController.post("/create", async (req, res) => {
    const create = await m$siram.createSiram(req.body)
    response.sendResponse(res, create)
})

// Endpoint untuk get status
penyiramanSystemController.get("/get", async (req, res) => {
    const get = await m$siram.getSiram()
    response.sendResponse(res, get)
})

module.exports = penyiramanSystemController
