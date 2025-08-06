const Joi = require("joi");
const prisma = require("../helper/database");
const validate = require("../helper/validation");

class _currentAmonia {
  GetValue = async (id_sensor) => {
    try {
      const detail = await prisma.data_Current_Amonia.findUnique({
        where: {
          id_sensor: id_sensor,
        },
        select: {
          amonia: true,
        },
      });

      return {
        status: true,
        data: detail,
      };
    } catch (error) {
      console.error("GetValue dataCurrentAmonia module Error:", error);
      return {
        status: false,
        error,
      };
    }
  };

  listSensorData = async () => {
    try {
      const list = await prisma.data_Current_Amonia.findMany();

      return {
        status: true,
        data: list,
      };
    } catch (error) {
      console.error("listSensorData dataCurrentAmonia module Error:", error);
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
          error: "Id_Sensor Not Found",
        };
      }

      const existing = await prisma.data_Current_Amonia.findUnique({
        where: {
          id_sensor: body.id_sensor,
        },
      });

      if (existing) {
        return {
          status: false,
          code: 401,
          error: "id_sensor Already Exists",
        };
      }

      const add = await prisma.data_Current_Amonia.create({
        data: {
          amonia: 0,
          sensor: {
            connect: {
              id: sen.id,
            },
          },
          id_sensor: body.id_sensor, // penting agar tersimpan di field id_sensor
        },
      });

      return {
        status: true,
        data: add,
      };
    } catch (error) {
      console.error("createSensorData dataCurrentAmonia module Error:", error);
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
      amonia: Joi.number().required(),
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

    await prisma.data_Current_Amonia.upsert({
      where: { id_sensor: body.id_sensor },
      update: { amonia: body.amonia },
      create: {
        amonia: body.amonia,
        sensor: { connect: { id: sen.id } },
      },
    });

    await prisma.sensor_Data_Amonia.create({
      data: {
        amonia: body.amonia,
        sensor: { connect: { id: sen.id } },
      },
    });

    return {
      status: true,
      message: "Data amonia berhasil disimpan ke current dan historis",
    };
  } catch (error) {
    console.error("sendData amonia error:", error);
    return { status: false, error };
  }
};

  deleteList = async (id_sensor) => {
    try {
      const deleted = await prisma.data_Current_Amonia.delete({
        where: {
          id_sensor: id_sensor,
        },
      });

      return {
        status: true,
        data: deleted,
      };
    } catch (error) {
      console.error("deleteList dataCurrentAmonia module Error:", error);
      return {
        status: false,
        error,
      };
    }
  };
}

module.exports = new _currentAmonia();
