// Execute a Call suggestion and send all of the user's active Call suggestions to My Schedule.
// bulkExecution: "none" (default), "allAccount", or "allUser"
ds.executeSuggestionAction("SUGGESTION_ID", "execute", "allUser").then(console.log, console.warn);
