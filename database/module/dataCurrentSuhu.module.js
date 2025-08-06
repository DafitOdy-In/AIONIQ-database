const Joi = require("joi");
const prisma = require("../helper/database");
const validate = require("../helper/validation");

class _currentSuhu {
  GetValue = async (id) => {
    try {
      const detail = await prisma.data_Current_Suhu.findFirst({
        where: {
          id_sensor: id,
        },
        select: {
          suhu: true,
        },
      });

      return {
        status: true,
        data: detail,
      };
    } catch (error) {
      console.error("GetValue dataCurrentSuhu module Error:", error);
      return {
        status: false,
        error,
      };
    }
  };

  listSensorData = async () => {
    try {
      const list = await prisma.data_Current_Suhu.findMany();

      return {
        status: true,
        data: list,
      };
    } catch (error) {
      console.error("listSensorData dataCurrentSuhu module Error:", error);
      return {
        status: false,
        error,
      };
    }
  };

  createSensorData = async (body) => {
    try {
      const schema = Joi.object({
        id_sensor: Joi.number().required(),
      }).options({ abortEarly: false });

      validate(schema, body);

      const sen = await prisma.sensor.findUnique({
        where: {
          id_sensor: body.id_sensor,
        },
        select: {
          id: true,
        },
      });

      if (!sen) {
        return {
          status: false,
          code: 401,
          error: "id_sensor Not Found",
        };
      }

      const existing = await prisma.data_Current_Suhu.findFirst({
        where: {
          id_sensor: body.id_sensor,
        },
        select: {
          id_sensor: true,
        },
      });

      if (existing) {
        return {
          status: false,
          code: 401,
          error: "id_sensor Already Exists",
        };
      }

      const add = await prisma.data_Current_Suhu.create({
        data: {
          suhu: 0,
          sensor: {
            connect: {
              id: sen.id,
            },
          },
        },
      });

      return {
        status: true,
        data: add,
      };
    } catch (error) {
      console.error("createSensorData dataCurrentSuhu module Error:", error);
      return {
        status: false,
        error,
      };
    }
  };

  sendData = async (body) => {
  try {
    const schema = Joi.object({
      id_sensor: Joi.number().required(),
      suhu: Joi.number().required(),
    }).options({ abortEarly: false });

    validate(schema, body);

    const sen = await prisma.sensor.findUnique({
      where: { id_sensor: body.id_sensor },
      select: { id: true },
    });

    if (!sen) {
      return {
        status: false,
        code: 401,
        error: "Id_Sensor Not Found",
      };
    }

    await prisma.data_Current_Suhu.upsert({
      where: { id_sensor: body.id_sensor },
      update: { suhu: body.suhu },
      create: {
        suhu: body.suhu,
        sensor: { connect: { id: sen.id } },
      },
    });

    await prisma.sensor_Data_Suhu.create({
      data: {
        suhu: body.suhu,
        sensor: { connect: { id: sen.id } },
      },
    });

    return {
      status: true,
      message: "Data suhu berhasil disimpan ke current dan historis",
    };
  } catch (error) {
    console.error("sendData suhu error:", error);
    return { status: false, error };
  }
};

  deleteList = async (id) => {
    try {
      const deleted = await prisma.data_Current_Suhu.deleteMany({
        where: {
          id_sensor: id,
        },
      });

      return {
        status: true,
        data: deleted,
      };
    } catch (error) {
      console.error("deleteList dataCurrentSuhu module Error:", error);
      return {
        status: false,
        error,
      };
    }
  };
}

module.exports = new _currentSuhu();
