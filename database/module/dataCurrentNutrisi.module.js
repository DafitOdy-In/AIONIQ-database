const Joi = require("joi");
const prisma = require("../helper/database");
const validate = require("../helper/validation");

class _currentNutrisi {
  GetValue = async (id) => {
    try {
      const detail = await prisma.data_Current_Nutrisi.findFirst({
        where: {
          id_sensor: id,
        },
        select: {
          nutrisi: true,
        },
      });

      return {
        status: true,
        data: detail,
      };
    } catch (error) {
      console.error("GetValue dataCurrentNutrisi module Error:", error);
      return {
        status: false,
        error,
      };
    }
  };

  listSensorData = async () => {
    try {
      const list = await prisma.data_Current_Nutrisi.findMany();

      return {
        status: true,
        data: list,
      };
    } catch (error) {
      console.error("listSensorData dataCurrentNutrisi module Error:", error);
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

      const existing = await prisma.data_Current_Nutrisi.findFirst({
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

      const add = await prisma.data_Current_Nutrisi.create({
        data: {
          nutrisi: 0,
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
      console.error("createSensorData dataCurrentNutrisi module Error:", error);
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
      nutrisi: Joi.number().required(),
    }).options({ abortEarly: false });

    validate(schema, body);

    const sen = await prisma.sensor.findFirst({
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

    await prisma.data_Current_Nutrisi.upsert({
      where: { id_sensor: body.id_sensor },
      update: { nutrisi: body.nutrisi },
      create: {
        nutrisi: body.nutrisi,
        sensor: { connect: { id: sen.id } },
      },
    });

    await prisma.sensor_Data_Nutrisi.create({
      data: {
        nutrisi: body.nutrisi,
        sensor: { connect: { id: sen.id } },
      },
    });

    return {
      status: true,
      message: "Data nutrisi berhasil disimpan ke current dan historis",
    };
  } catch (error) {
    console.error("sendData nutrisi error:", error);
    return { status: false, error };
  }
};

  deleteList = async (id) => {
    try {
      const deleted = await prisma.data_Current_Nutrisi.deleteMany({
        where: {
          id_sensor: id,
        },
      });

      return {
        status: true,
        data: deleted,
      };
    } catch (error) {
      console.error("deleteList dataCurrentNutrisi module Error:", error);
      return {
        status: false,
        error,
      };
    }
  };
}

module.exports = new _currentNutrisi();
