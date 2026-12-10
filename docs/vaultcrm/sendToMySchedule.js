// Supported on iPad for the Territory, Account, and Account Plan entry points
ds.queryRecord({ object: "account__v", fields: ["id"], limit: 10 }).then((resp) => {
    let accountIds = resp.account__v.map((account) => account.id);
    return ds.sendToMySchedule({ accountIds: accountIds });
}).then(() => console.log("User returned from My Schedule"), console.warn);
