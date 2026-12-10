// Find a document, then open it in the document viewer
ds.queryDocuments({ fields: ["id"], where: "binder__v = false", limit: 1 }).then((resp) => {
    return ds.viewDocument(String(resp.data[0].id));
}).then(console.log, console.warn);
