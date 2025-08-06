const Joi = require("joi");
const prisma = require("../helper/database");
const validate = require("../helper/validation");

class _sensorAmonia {
  addDataSensor = async (body) => {
    try {
      const schema = Joi.object({
        id_sensor: Joi.number().required(),
        amonia: Joi.number().required(),
      }).options({ abortEarly: false });

      validate(schema, body);

      const sensor = await prisma.sensor.findUnique({
        where: { id_sensor: body.id_sensor },
      });

      if (!sensor) {
        return { status: false, code: 404, error: "id_sensor not found" };
      }

      const add = await prisma.sensor_Data_Amonia.create({
        data: {
          amonia: body.amonia,
          sensor: { connect: { id: sensor.id } }, // pakai ID internal Prisma
        },
      });

      return { status: true, data: add };
    } catch (error) {
      console.error("addDataSensor sensorAmonia Error:", error);
      return { status: false, error };
    }
  };

  getAllData = async (id) => {
    try {
      const list = await prisma.sensor_Data_Amonia.findMany({
        where: { id_sensor: id },
      });
      return { status: true, data: list };
    } catch (error) {
      console.error("getAllData sensorAmonia Error:", error);
      return { status: false, error };
    }
  };

  destroAll = async (id) => {
    try {
      const destroy = await prisma.sensor_Data_Amonia.deleteMany({
        where: { id_sensor: id },
      });
      return { status: true, data: destroy };
    } catch (error) {
      console.error("destroAll sensorAmonia Error:", error);
      return { status: false, error };
    }
  };
}

module.exports = new _sensorAmonia();
