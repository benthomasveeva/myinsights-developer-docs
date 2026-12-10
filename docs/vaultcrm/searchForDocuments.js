let config = {
    keyword: "cardiology",
    fields: ["id", "name__v", "title__v", "document_number__v"]
};
ds.searchForDocuments(config).then(console.log, console.warn);
