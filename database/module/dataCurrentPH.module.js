const Joi = require("joi");
const prisma = require("../helper/database");
const validate = require("../helper/validation");

class _currentPH {
  GetValue = async (id) => {
    try {
      const detail = await prisma.data_Current_PH.findFirst({
        where: {
          id_sensor: id,
        },
        select: {
          ph: true,
        },
      });

      return {
        status: true,
        data: detail,
      };
    } catch (error) {
      console.error("GetValue dataCurrentPH module Error:", error);
      return {
        status: false,
        error,
      };
    }
  };

  listSensorData = async () => {
    try {
      const list = await prisma.data_Current_PH.findMany();

      return {
        status: true,
        data: list,
      };
    } catch (error) {
      console.error("listSensorData dataCurrentPH module Error:", error);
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

      const existing = await prisma.data_Current_PH.findFirst({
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

      const add = await prisma.data_Current_PH.create({
        data: {
          ph: 0,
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
      console.error("createSensorData dataCurrentPH module Error:", error);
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
      ph: Joi.number().required(),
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

    //Update/insert ke data_Current_PH
    await prisma.data_Current_PH.upsert({
      where: { id_sensor: body.id_sensor },
      update: { ph: body.ph },
      create: {
        ph: body.ph,
        sensor: { connect: { id: sen.id } },
      },
    });

    await prisma.sensor_Data_PH.create({
      data: {
        ph: body.ph,
        sensor: { connect: { id: sen.id } },
      },
    });

    return {
      status: true,
      message: "Data berhasil disimpan ke current dan historis",
    };
  } catch (error) {
    console.error("sendData dataCurrentPH module Error:", error);
    return {
      status: false,
      error,
    };
  }
};

  deleteList = async (id) => {
    try {
      const deleted = await prisma.data_Current_PH.deleteMany({
        where: {
          id_sensor: id,
        },
      });

      return {
        status: true,
        data: deleted,
      };
    } catch (error) {
      console.error("deleteList dataCurrentPH module Error:", error);
      return {
        status: false,
        error,
      };
    }
  };
}

module.exports = new _currentPH();
