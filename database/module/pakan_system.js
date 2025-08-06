const Joi = require("joi")
const prisma = require("../helper/database")
const validate = require("../helper/validation")

class _pakanSystem {
  async updatePakan(body) {
    try {
      const schema = Joi.object({
        id: Joi.number().required(),
        stat: Joi.number().required()
      }).options({ abortEarly: false })

      validate(schema, body)

      const update = await prisma.pakan_System.update({
        where: { id: body.id },
        data: { stat: body.stat }
      })

      return { status: true, data: update }

    } catch (error) {
      console.error('updatePakan error:', error)
      return { status: false, error }
    }
  }

  async createPakan(body) {
    try {
      const schema = Joi.object({
        stat: Joi.number().required()
      }).options({ abortEarly: false })

      validate(schema, body)

      const create = await prisma.pakan_System.create({
        data: { stat: body.stat }
      })

      return { status: true, data: create }

    } catch (error) {
      console.error('createPakan error:', error)
      return { status: false, error }
    }
  }

  async getPakan() {
    try {
      const data = await prisma.pakan_System.findMany({
        select: { stat: true }
      })
      return { status: true, data }

    } catch (error) {
      console.error('getPakan error:', error)
      return { status: false, error }
    }
  }
}

module.exports = new _pakanSystem()
