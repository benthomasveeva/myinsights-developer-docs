let config = {
    fields: ["id", "name__v", "document_number__v", "major_version_number__v"],
    where: "binder__v = false",
    sort: ["name__v ASC"],
    limit: 5
};
ds.queryDocuments(config).then(console.log, console.warn);
