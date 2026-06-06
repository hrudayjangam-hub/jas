const Settings = require('../models/Settings');
const AppError = require('../utils/AppError');

exports.getSettings = async (req, res, next) => {
  try {
    let settings = await Settings.findOne({ userId: req.user.id });
    if (!settings) {
      settings = await Settings.create({ userId: req.user.id });
    }
    res.status(200).json({ success: true, data: { settings } });
  } catch (error) {
    next(error);
  }
};

exports.updateSettings = async (req, res, next) => {
  try {
    const allowedFields = ['theme', 'emailNotifications', 'pushNotifications', 'language', 'timezone', 'twoFactorAuth'];
    const updateData = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }
    const settings = await Settings.findOneAndUpdate(
      { userId: req.user.id },
      { $set: updateData },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json({ success: true, data: { settings } });
  } catch (error) {
    next(error);
  }
};
