const { Router } = require("express");
const response = require("../helper/response");


// Import module masing-masing sensor
const m$ph = require("../module/dataCurrentPH.module");
const m$suhu = require("../module/dataCurrentSuhu.module");
const m$kelembaban = require("../module/dataCurrentKelembaban.module");
const m$nutrisi = require("../module/dataCurrentNutrisi.module");
const m$amonia = require("../module/dataCurrentAmonia.module");

const sensorNowController = Router();

/* ---------- PH SENSOR ---------- */

sensorNowController.put("/ph/update", async (req, res) => {
  const result = await m$ph.sendData(req.body);
  response.sendResponse(res, result);
});

sensorNowController.get("/ph", async (req, res) => {
  const result = await m$ph.listSensorData();
  response.sendResponse(res, result);
});

sensorNowController.get("/ph/:id", async (req, res) => {
  const result = await m$ph.GetValue(Number(req.params.id));
  response.sendResponse(res, result);
});

sensorNowController.delete("/ph/:id", async (req, res) => {
  const result = await m$ph.deleteList(Number(req.params.id));
  response.sendResponse(res, result);
});

/* ---------- SUHU SENSOR ---------- */

sensorNowController.put("/suhu/update", async (req, res) => {
  const result = await m$suhu.sendData(req.body);
  response.sendResponse(res, result);
});

sensorNowController.get("/suhu", async (req, res) => {
  const result = await m$suhu.listSensorData();
  response.sendResponse(res, result);
});

sensorNowController.get("/suhu/:id", async (req, res) => {
  const result = await m$suhu.GetValue(Number(req.params.id));
  response.sendResponse(res, result);
});

sensorNowController.delete("/suhu/:id", async (req, res) => {
  const result = await m$suhu.deleteList(Number(req.params.id));
  response.sendResponse(res, result);
});

/* ---------- KELEMBABAN SENSOR ---------- */

sensorNowController.put("/kelembaban/update", async (req, res) => {
  const result = await m$kelembaban.sendData(req.body);
  response.sendResponse(res, result);
});

sensorNowController.get("/kelembaban", async (req, res) => {
  const result = await m$kelembaban.listSensorData();
  response.sendResponse(res, result);
});

sensorNowController.get("/kelembaban/:id", async (req, res) => {
  const result = await m$kelembaban.GetValue(Number(req.params.id));
  response.sendResponse(res, result);
});

sensorNowController.delete("/kelembaban/:id", async (req, res) => {
  const result = await m$kelembaban.deleteList(Number(req.params.id));
  response.sendResponse(res, result);
});

/* ---------- NUTRISI SENSOR ---------- */

sensorNowController.put("/nutrisi/update", async (req, res) => {
  const result = await m$nutrisi.sendData(req.body);
  response.sendResponse(res, result);
});

sensorNowController.get("/nutrisi", async (req, res) => {
  const result = await m$nutrisi.listSensorData();
  response.sendResponse(res, result);
});

sensorNowController.get("/nutrisi/:id", async (req, res) => {
  const result = await m$nutrisi.GetValue(Number(req.params.id));
  response.sendResponse(res, result);
});

sensorNowController.delete("/nutrisi/:id", async (req, res) => {
  const result = await m$nutrisi.deleteList(Number(req.params.id));
  response.sendResponse(res, result);
});

/* ---------- NILAI AMONIA ---------- */

sensorNowController.put("/amonia/update", async (req, res) => {
  const result = await m$amonia.sendData(req.body);
  response.sendResponse(res, result);
});

sensorNowController.get("/amonia", async (req, res) => {
  const result = await m$amonia.listSensorData();
  response.sendResponse(res, result);
});

sensorNowController.get("/amonia/:id", async (req, res) => {
  const result = await m$amonia.GetValue(Number(req.params.id));
  response.sendResponse(res, result);
});

sensorNowController.delete("/amonia/:id", async (req, res) => {
  const result = await m$amonia.deleteList(Number(req.params.id));
  response.sendResponse(res, result);
});

module.exports = sensorNowController;
