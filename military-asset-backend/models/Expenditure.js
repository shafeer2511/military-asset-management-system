const ExpenditureSchema = new mongoose.Schema({
  base: { type: mongoose.Schema.Types.ObjectId, ref: 'Base' },
  equipmentType: { type: mongoose.Schema.Types.ObjectId, ref: 'EquipmentType' },
  quantity: Number,
  serialNumber: String,
  reason: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Expenditure', ExpenditureSchema);