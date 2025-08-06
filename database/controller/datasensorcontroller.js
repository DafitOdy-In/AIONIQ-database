const { Router } = require("express");
const m$ph = require("../module/dataSensorPH.module");
const m$suhu = require("../module/dataSensorSuhu.module");
const m$kelembaban = require("../module/dataSensorKelembaban.module");
const m$nutrisi = require("../module/dataSensorNutrisi.module");
const m$amonia = require("../module/dataSensorAmonia.module");
const response = require("../helper/response");

const dataSensorController = Router();

/**
 * NUTRISI
 * @body { sensor_id: Int, nutrisi: Float }
 * POST /nutrisi/add
 */
dataSensorController.post("/nutrisi/add", async (req, res) => {
  const add = await m$nutrisi.addDataSensor(req.body);
  response.sendResponse(res, add);
});

dataSensorController.get("/nutrisi/alldata/:id", async (req, res) => {
  const list = await m$nutrisi.getAllData(Number(req.params.id));
  response.sendResponse(res, list);
});

dataSensorController.delete("/nutrisi/destroy/:id", async (req, res) => {
  const destroy = await m$nutrisi.destroAll(Number(req.params.id));
  response.sendResponse(res, destroy);
});

/**
 * PH
 * @body { sensor_id: Int, ph: Float }
 * POST /ph/add
 */
dataSensorController.post("/ph/add", async (req, res) => {
  const add = await m$ph.addDataSensor(req.body);
  response.sendResponse(res, add);
});

dataSensorController.get("/ph/alldata/:id", async (req, res) => {
  const list = await m$ph.getAllData(Number(req.params.id));
  response.sendResponse(res, list);
});

dataSensorController.delete("/ph/destroy/:id", async (req, res) => {
  const destroy = await m$ph.destroAll(Number(req.params.id));
  response.sendResponse(res, destroy);
});

/**
 * SUHU
 * @body { sensor_id: Int, suhu: Float }
 * POST /suhu/add
 */
dataSensorController.post("/suhu/add", async (req, res) => {
  const add = await m$suhu.addDataSensor(req.body);
  response.sendResponse(res, add);
});

dataSensorController.get("/suhu/alldata/:id", async (req, res) => {
  const list = await m$suhu.getAllData(Number(req.params.id));
  response.sendResponse(res, list);
});

dataSensorController.delete("/suhu/destroy/:id", async (req, res) => {
  const destroy = await m$suhu.destroAll(Number(req.params.id));
  response.sendResponse(res, destroy);
});

/**
 * KELEMBABAN
 * @body { sensor_id: Int, kelembaban: Float }
 * POST /kelembaban/add
 */
dataSensorController.post("/kelembaban/add", async (req, res) => {
  const add = await m$kelembaban.addDataSensor(req.body);
  response.sendResponse(res, add);
});

dataSensorController.get("/kelembaban/alldata/:id", async (req, res) => {
  const list = await m$kelembaban.getAllData(Number(req.params.id));
  response.sendResponse(res, list);
});

dataSensorController.delete("/kelembaban/destroy/:id", async (req, res) => {
  const destroy = await m$kelembaban.destroAll(Number(req.params.id));
  response.sendResponse(res, destroy);
});

/**
 * AMONIA
 * @body { sensor_id: Int, amonia: Float }
 * POST /amonia/add
 */
dataSensorController.post("/amonia/add", async (req, res) => {
  const add = await m$amonia.addDataSensor(req.body);
  response.sendResponse(res, add);
});

dataSensorController.get("/amonia/alldata/:id", async (req, res) => {
  const list = await m$amonia.getAllData(Number(req.params.id));
  response.sendResponse(res, list);
});

dataSensorController.delete("/amonia/destroy/:id", async (req, res) => {
  const destroy = await m$amonia.destroAll(Number(req.params.id));
  response.sendResponse(res, destroy);
});

module.exports = dataSensorController;
