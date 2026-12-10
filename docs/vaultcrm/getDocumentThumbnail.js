// Find a document, then get its thumbnail URL (null if it has no thumbnail)
ds.queryDocuments({ fields: ["id"], where: "binder__v = false", limit: 1 }).then((resp) => {
    return ds.getDocumentThumbnail(String(resp.data[0].id));
}).then(console.log, console.warn);
