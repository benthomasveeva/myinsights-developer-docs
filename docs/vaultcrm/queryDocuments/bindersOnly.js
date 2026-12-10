let config = {
    fields: ["id", "name__v", "document_number__v"],
    where: "binder__v = true",
    sort: ["name__v ASC"]
};
ds.queryDocuments(config).then(console.log, console.warn);
