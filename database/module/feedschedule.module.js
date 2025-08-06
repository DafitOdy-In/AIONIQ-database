const Joi = require("joi");
const prisma = require("../helper/database");
const validate = require("../helper/validation");

class _scheduleModule {
  listSchedule = async () => {
    try {
      const data = await prisma.feedSchedule.findMany();
      return { status: true, data };
    } catch (error) {
      console.error("listSchedule Error:", error);
      return { status: false, error };
    }
  };

  getScheduleById = async (id) => {
    try {
      const data = await prisma.feedSchedule.findUnique({
        where: { id: Number(id) },
      });

      if (!data) {
        return { status: false, error: "Schedule not found" };
      }

      return { status: true, data };
    } catch (error) {
      console.error("getScheduleById Error:", error);
      return { status: false, error };
    }
  };

  updateSchedule = async (id, body) => {
    try {
      const schema = Joi.object({
        jam: Joi.string().required(),
        hari: Joi.string().required(),
        tanggal: Joi.string().required(),
        durasi: Joi.number().required(),
        status: Joi.boolean().required(),
        slot: Joi.string().valid("pagi", "siang", "malam").required()
      });

      validate(schema, body);

      const slotData = {
        jam: body.jam,
        hari: body.hari,
        tanggal: body.tanggal,
        durasi: body.durasi,
        status: body.status
      };

      const updated = await prisma.feedSchedule.update({
        where: { id: Number(id) },
        data: {
          [body.slot]: slotData
        },
      });

      return { status: true, data: updated };
    } catch (error) {
      console.error("updateSchedule Error:", error);
      return { status: false, error };
    }
  };

  createSchedule = async () => {
    try {
      const existing = await prisma.feedSchedule.findFirst();
      if (existing) {
        return { status: false, error: "Schedule already exists" };
      }

      const newSchedule = await prisma.feedSchedule.create({
        data: {
          pagi: {
            jam: "",
            hari: "",
            tanggal: "",
            durasi: 0,
            status: false
          },
          siang: {
            jam: "",
            hari: "",
            tanggal: "",
            durasi: 0,
            status: false
          },
          malam: {
            jam: "",
            hari: "",
            tanggal: "",
            durasi: 0,
            status: false
          }
        }
      });

      return { status: true, data: newSchedule };
    } catch (error) {
      console.error("createSchedule Error:", error);
      return { status: false, error };
    }
  };
}

module.exports = new _scheduleModule();
