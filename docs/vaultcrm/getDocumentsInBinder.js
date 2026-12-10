// Find a binder, then list the documents directly inside it
ds.queryDocuments({ fields: ["id", "name__v"], where: "binder__v = true", limit: 1 }).then((resp) => {
    if (resp.data.length === 0) {
        return "No binders";
    }
    return ds.getDocumentsInBinder({
        binder: String(resp.data[0].id),
        fields: ["id", "name__v", "document_number__v", "binder__v"]
    });
}).then(console.log, console.warn);
