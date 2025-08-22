const AuditLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action: String,
  resourceType: String,
  resourceId: String,
  before: Object,
  after: Object,
  meta: Object
}, { timestamps: true });

module.exports = mongoose.model('AuditLog', AuditLogSchema);