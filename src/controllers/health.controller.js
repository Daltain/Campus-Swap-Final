export function healthCheck(req, res) {
  res.status(200).json({
    success: true,
    message: 'CampusSwap API is running',
    data: { status: 'ok', timestamp: new Date().toISOString() },
  })
}
