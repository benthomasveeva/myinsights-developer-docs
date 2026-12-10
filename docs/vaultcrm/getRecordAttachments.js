// List the attachments on the current account
ds.getDataForCurrentObject("account__v", "id").then((resp) => {
    return ds.getRecordAttachments({
        object: "account__v",
        id: resp.account__v.id,
        fields: ["id", "filename__v", "format__v", "size__v", "version__v"]
    });
}).then(console.log, console.warn);
