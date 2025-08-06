const Joi = require("joi");
const prisma = require("../helper/database");
const validate = require("../helper/validation");

class _currentKelembaban {
  GetValue = async (id_sensor) => {
    try {
      const detail = await prisma.data_Current_Kelembaban.findUnique({
        where: {
          id_sensor: id_sensor,
        },
        select: {
          kelembaban: true,
        },
      });

      return {
        status: true,
        data: detail,
      };
    } catch (error) {
      console.error("GetValue dataCurrentKelembaban module Error:", error);
      return {
        status: false,
        error,
      };
    }
  };

  listSensorData = async () => {
    try {
      const list = await prisma.data_Current_Kelembaban.findMany();

      return {
        status: true,
        data: list,
      };
    } catch (error) {
      console.error("listSensorData dataCurrentKelembaban module Error:", error);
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

      const existing = await prisma.data_Current_Kelembaban.findUnique({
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

      const add = await prisma.data_Current_Kelembaban.create({
        data: {
          kelembaban: 0,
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
      console.error("createSensorData dataCurrentKelembaban module Error:", error);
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
      kelembaban: Joi.number().required(),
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

    await prisma.data_Current_Kelembaban.upsert({
      where: { id_sensor: body.id_sensor },
      update: { kelembaban: body.kelembaban },
      create: {
        kelembaban: body.kelembaban,
        sensor: { connect: { id: sen.id } },
      },
    });

    await prisma.sensor_Data_Kelembaban.create({
      data: {
        kelembaban: body.kelembaban,
        sensor: { connect: { id: sen.id } },
      },
    });

    return {
      status: true,
      message: "Data kelembaban berhasil disimpan ke current dan historis",
    };
  } catch (error) {
    console.error("sendData kelembaban error:", error);
    return { status: false, error };
  }
};

  deleteList = async (id_sensor) => {
    try {
      const deleted = await prisma.data_Current_Kelembaban.delete({
        where: {
          id_sensor: id_sensor,
        },
      });

      return {
        status: true,
        data: deleted,
      };
    } catch (error) {
      console.error("deleteList dataCurrentKelembaban module Error:", error);
      return {
        status: false,
        error,
      };
    }
  };
}

module.exports = new _currentKelembaban();
