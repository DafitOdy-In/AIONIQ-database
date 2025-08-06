const Joi = require("joi");
const prisma = require("../helper/database");
const validate = require("../helper/validation");

class _sensorSuhu {
  addDataSensor = async (body) => {
    try {
      const schema = Joi.object({
        id_sensor: Joi.number().required(),
        suhu: Joi.number().required(),
      }).options({ abortEarly: false });

      validate(schema, body);

      const sensor = await prisma.sensor.findUnique({
        where: { id_sensor: body.id_sensor },
      });

      if (!sensor) {
        return { status: false, code: 404, error: "id_sensor not found" };
      }

      const add = await prisma.sensor_Data_Suhu.create({
        data: {
          suhu: body.suhu,
          sensor: {
            connect: {
              id: sensor.id, // koneksi relasi pakai id (PK)
            },
          },
        },
      });

      return { status: true, data: add };
    } catch (error) {
      console.error("addDataSensor suhu error:", error);
      return { status: false, error };
    }
  };

  getAllData = async (id) => {
    try {
      const list = await prisma.sensor_Data_Suhu.findMany({
        where: { id_sensor: id },
      });
      return { status: true, data: list };
    } catch (error) {
      console.error("getAllData suhu error:", error);
      return { status: false, error };
    }
  };

  destroAll = async (id) => {
    try {
      const destroy = await prisma.sensor_Data_Suhu.deleteMany({
        where: { id_sensor: id },
      });
      return { status: true, data: destroy };
    } catch (error) {
      console.error("destroAll suhu error:", error);
      return { status: false, error };
    }
  };
}

module.exports = new _sensorSuhu();
