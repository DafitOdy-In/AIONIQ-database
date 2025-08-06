const { Router } = require ("express");
const m$sensor = require("../module/sensor.module");
const response = require("../helper/response");

const sensorcontroller = Router();

/**
 * CREATE SENSOR
 * @body { id_sensor: Int, sensor_name: String, description: String }
 * POST /sensor/create
 */
sensorcontroller.post("/create", async (req, res) => {
  const result = await m$sensor.createSensor(req.body);
  response.sendResponse(res, result);
});

/**
 * GET ALL SENSORS
 * GET /sensor/list
 */
sensorcontroller.get("/list", async (req, res) => {
  const result = await m$sensor.listSensor();
  response.sendResponse(res, result);
});

/**
 * DELETE SENSOR BY ID
 * DELETE /sensor/delete/:id
 */
sensorcontroller.delete("/delete/:id", async (req, res) => {
  const id = Number(req.params.id);
  const result = await m$sensor.destroySensor(id);
  response.sendResponse(res, result);
});

/**
 * UPDATE SENSOR BY BODY
 * @body { id_sensor: Int, sensor_name: String, description: String }
 * PUT /sensor/update
 */
sensorcontroller.put("/update", async (req, res) => {
  const result = await m$sensor.updateSensor(req.body);
  response.sendResponse(res, result);
});

module.exports = sensorcontroller;
