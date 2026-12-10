// Summarize the upcoming changes to the current territory
ds.getFeedbackData().then((resp) => {
    console.log(`${resp.territoryName} (${resp.status}), due ${resp.dueDate}`);
    console.log(`Accounts added: ${resp.addedAccounts}, dropped: ${resp.droppedAccounts}`);
    console.log(`Pending challenges: ${resp.pendingChallengeAccounts}`);
}, console.warn);
