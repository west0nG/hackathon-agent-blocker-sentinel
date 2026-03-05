export async function createJiraTicket(summary, projectKey, channelName, ageHours) {
  await new Promise(r => setTimeout(r, 800))
  const num = Math.floor(Math.random() * 900) + 100
  const ticketId = `${projectKey}-${num}`
  return {
    ticketId,
    url: `https://jira.example.com/browse/${ticketId}`,
  }
}
