const sensorController = require('./controller/sensorcontroller')
const dataSensorController = require('./controller/datasensorcontroller')
const sensorNowController = require('./controller/datacurrentnowcontroller')
const pakanSystemController = require('./controller/pakansystemcontroller')
const penyiramanSystemController = require('./controller/penyiramansystemcontroller')
const feedScheduleController = require('./controller/feedschedulecontroller')


const _routes = [
    ['sensor', sensorController],
    ['data', dataSensorController],
    ['value', sensorNowController],
    ['pakan', pakanSystemController],
    ['siram', penyiramanSystemController],
    ['schedule', feedScheduleController],
]

const routes = (app) => {
    _routes.forEach(route => {
        const [url, controller] = route
        app.use(`/api/${url}`,controller)
    })
}

module.exports = routes