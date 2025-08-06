const Joi = require("joi");
const prisma = require("../helper/database");
const validate = require("../helper/validation");

class _sensorPH {
  addDataSensor = async (body) => {
    try {
      const schema = Joi.object({
        id_sensor: Joi.number().required(),
        ph: Joi.number().required(),
      }).options({ abortEarly: false });

      validate(schema, body);

      // Cari sensor berdasarkan id_sensor (bukan id PK)
      const sensor = await prisma.sensor.findUnique({
        where: { id_sensor: body.id_sensor },
      });

      if (!sensor) {
        return { status: false, code: 404, error: "id_sensor not found" };
      }

      const add = await prisma.sensor_Data_PH.create({
        data: {
          ph: body.ph,
          sensor: {
            connect: {
              id: sensor.id, // gunakan id PK untuk koneksi relasi
            },
          },
        },
      });

      return { status: true, data: add };
    } catch (error) {
      console.error("addDataSensor PH error:", error);
      return { status: false, error };
    }
  };

  getAllData = async (id) => {
    try {
      const list = await prisma.sensor_Data_PH.findMany({
        where: { id_sensor: id }, // sesuai relasi di model Prisma
      });
      return { status: true, data: list };
    } catch (error) {
      console.error("getAllData PH error:", error);
      return { status: false, error };
    }
  };

  destroAll = async (id) => {
    try {
      const destroy = await prisma.sensor_Data_PH.deleteMany({
        where: { id_sensor: id },
      });
      return { status: true, data: destroy };
    } catch (error) {
      console.error("destroAll PH error:", error);
      return { status: false, error };
    }
  };
}

module.exports = new _sensorPH();
