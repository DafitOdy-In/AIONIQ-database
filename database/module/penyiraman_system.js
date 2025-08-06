const Joi = require("joi")
const prisma = require("../helper/database")
const validate = require("../helper/validation")

class _penyiramanSystem {
  async updateSiram(body) {
    try {
      const schema = Joi.object({
        id: Joi.number().required(),
        stat: Joi.number().required()
      }).options({ abortEarly: false })

      validate(schema, body)

      const update = await prisma.penyiraman_System.update({
        where: { id: body.id },
        data: { stat: body.stat }
      })

      return { status: true, data: update }

    } catch (error) {
      console.error('updateSiram error:', error)
      return { status: false, error }
    }
  }

  async createSiram(body) {
    try {
      const schema = Joi.object({
        stat: Joi.number().required()
      }).options({ abortEarly: false })

      validate(schema, body)

      const create = await prisma.penyiraman_System.create({
        data: { stat: body.stat }
      })

      return { status: true, data: create }

    } catch (error) {
      console.error('createSiram error:', error)
      return { status: false, error }
    }
  }

  async getSiram() {
    try {
      const data = await prisma.penyiraman_System.findMany({
        select: { stat: true }
      })
      return { status: true, data }

    } catch (error) {
      console.error('getSiram error:', error)
      return { status: false, error }
    }
  }
}

module.exports = new _penyiramanSystem()
