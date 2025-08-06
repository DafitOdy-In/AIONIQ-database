const Joi = require("joi");
const prisma = require("../helper/database");
const validate = require("../helper/validation");

class _sensor {
  createSensor = async (body) => {
    try {
      const schema = Joi.object({
        id_sensor: Joi.number().required(),
        sensor_name: Joi.string().required(),
        description: Joi.string().optional(),
      }).options({ abortEarly: false });

      validate(schema, body);

      const checkExist = await prisma.sensor.findFirst({
        where: { id_sensor: body.id_sensor },
      });

      if (checkExist) {
        return {
          status: false,
          code: 400,
          error: "Sensor ID already registered",
        };
      }

      const create = await prisma.sensor.create({
        data: {
          id_sensor: body.id_sensor,
          sensor_name: body.sensor_name,
          description: body.description || "",
        },
      });

      return {
        status: true,
        data: create,
      };
    } catch (error) {
      console.error("createSensor Error:", error);
      return {
        status: false,
        error,
      };
    }
  };

  listSensor = async () => {
    try {
      const list = await prisma.sensor.findMany();
      return {
        status: true,
        data: list,
      };
    } catch (error) {
      console.error("listSensor Error:", error);
      return {
        status: false,
        error,
      };
    }
  };

  updateSensor = async (body) => {
    try {
      const schema = Joi.object({
        id_sensor: Joi.number().required(),
        sensor_name: Joi.string().required(),
        description: Joi.string().optional(),
      }).options({ abortEarly: false });

      validate(schema, body);

      const update = await prisma.sensor.update({
        where: { id_sensor: body.id_sensor },
        data: {
          sensor_name: body.sensor_name,
          description: body.description || "",
        },
      });

      return {
        status: true,
        data: update,
      };
    } catch (error) {
      console.error("updateSensor Error:", error);
      return {
        status: false,
        error,
      };
    }
  };

  destroySensor = async (id) => {
    try {
      const destroy = await prisma.sensor.delete({
        where: { id_sensor: id },
      });

      return {
        status: true,
        data: destroy,
      };
    } catch (error) {
      console.error("destroySensor Error:", error);
      return {
        status: false,
        error,
      };
    }
  };
}

module.exports = new _sensor();
