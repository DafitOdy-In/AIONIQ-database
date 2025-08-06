const Joi = require("joi");
const prisma = require("../helper/database");
const validate = require("../helper/validation");

class _sensorNutrisi {
  addDataSensor = async (body) => {
    try {
      const schema = Joi.object({
        id_sensor: Joi.number().required(),
        nutrisi: Joi.number().required(),
      }).options({ abortEarly: false });

      validate(schema, body);

      const sensor = await prisma.sensor.findUnique({
        where: { id_sensor: body.id_sensor }, // pakai id_sensor karena unique
      });

      if (!sensor) {
        return { status: false, code: 404, error: "id_sensor not found" };
      }

      const add = await prisma.sensor_Data_Nutrisi.create({
        data: {
          nutrisi: body.nutrisi,
          sensor: {
            connect: {
              id: sensor.id, // tetap gunakan id (PK) untuk relasi
            },
          },
        },
      });

      return { status: true, data: add };
    } catch (error) {
      console.error("addDataSensor sensorNutrisi Error:", error);
      return { status: false, error };
    }
  };

  getAllData = async (id) => {
    try {
      const list = await prisma.sensor_Data_Nutrisi.findMany({
        where: { id_sensor: id }, // pastikan relasi field ini sesuai skema Prisma
      });
      return { status: true, data: list };
    } catch (error) {
      console.error("getAllData sensorNutrisi Error:", error);
      return { status: false, error };
    }
  };

  destroAll = async (id) => {
    try {
      const destroy = await prisma.sensor_Data_Nutrisi.deleteMany({
        where: { id_sensor: id },
      });
      return { status: true, data: destroy };
    } catch (error) {
      console.error("destroAll sensorNutrisi Error:", error);
      return { status: false, error };
    }
  };
}

module.exports = new _sensorNutrisi();
