export function formatDate(dateString) {
    const date = new Date(dateString)

    return date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric"
    })
}

export function formatDateTime(dateString) {
    const date = new Date(dateString)

    return date.toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
    })
}

export function formatRelative(dateString) {
    const date = new Date(dateString)
    const now = new Date()

    const diff = Math.floor((now - date) / 1000)

    if (diff < 60) return "Just now"
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`
    if (diff < 604800) return `${Math.floor(diff / 86400)} days ago`

    return formatDate(dateString)
}

export function formatTaskDue(dueDate, dueTime) {
    if (!dueDate) return "No due date"

    const base = new Date(dueDate)

    const datePart = base.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short"
    })

    if (!dueTime) return datePart

    return `${datePart} • ${dueTime}`
}