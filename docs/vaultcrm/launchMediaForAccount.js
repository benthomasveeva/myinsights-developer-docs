// Open the CLM library for the current account
ds.getDataForCurrentObject("account__v", "id").then((resp) => {
    return ds.launchMediaForAccount(resp.account__v.id);
}).then(console.log, console.warn);
