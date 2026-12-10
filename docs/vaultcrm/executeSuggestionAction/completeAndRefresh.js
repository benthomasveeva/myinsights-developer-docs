// Mark a suggestion as complete, then reload the account's remaining active suggestions
let accountId = "ACCOUNT_ID";
ds.executeSuggestionAction("SUGGESTION_ID", "complete").then((resp) => {
    if (resp && resp.success) {
        return ds.queryRecord({
            object: "suggestion__v",
            fields: ["id", "title__v", "posted_date__v", "priority__v"],
            where: `account__v = '${accountId}' AND status__v = 'active__v' AND actioned__v = null AND dismissed__v = null AND marked_as_complete__v = null`,
            sort: ["posted_date__v DESC"]
        });
    }
    return "The action was cancelled";
}).then(console.log, console.warn);
