const express = require('express');
const router = express.Router();
const feedScheduleModule = require('../module/feedschedule.module');

router.post('/create', async (req, res) => {
  try {
    const result = await feedScheduleModule.createSchedule();
    if (!result.status) throw result.error;
    res.status(201).json(result.data);
  } catch (error) {
    res.status(500).json({ error: error.toString() });
  }
});

router.put('/update/:id', async (req, res) => {
    try {
        const result = await feedScheduleModule.updateSchedule(req.params.id, req.body);
        res.status(200).json(result);
    } catch (error) {
        console.error("updateSchedule Error:", error);
        res.status(500).json({ error: 'Failed to update schedule' });
    }
});

router.get('/get', async (req, res) => {
    try {
        const result = await feedScheduleModule.listSchedule();
        res.status(200).json(result);
    } catch (error) {
        console.error("getSchedule Error:", error);
        res.status(500).json({ error: 'Failed to get schedule' });
    }
});

router.get('/get/:id', async (req, res) => {
  try {
    const result = await feedScheduleModule.getScheduleById(req.params.id);
    if (!result.status) throw result.error;
    res.status(200).json(result.data);
  } catch (error) {
    console.error("getScheduleById Error:", error);
    res.status(500).json({ error: error.toString() });
  }
});

module.exports = router;
