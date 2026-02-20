
export const createTimestamps = () => {
  const now = new Date().toISOString()

  return {
    createdAt: now,
    updatedAt: now
  }
}

export const nowReadable = (dateString) =>
  new Date(dateString).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  })

export const updateTimestamp = () => ({
  updatedAt: new Date().toISOString()
})

export const formatTime = (time) => {
  if (!time) return "—"

  const [hour, minute] = time.split(":")
  const h = Number(hour)

  const ampm = h >= 12 ? "PM" : "AM"
  const h12 = h % 12 || 12

  return `${h12}:${minute} ${ampm}`
}