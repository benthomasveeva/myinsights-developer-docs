// Walk a binder and every binder nested inside it, returning a flat list of documents
const fields = ["id", "name__v", "document_number__v", "binder__v"];

function getAllDocuments(binderId) {
    return ds.getDocumentsInBinder({ binder: binderId, fields: fields }).then((resp) => {
        let documents = resp.data.filter((doc) => !doc.binder__v);
        let nested = resp.data
            .filter((doc) => doc.binder__v)
            .map((binder) => getAllDocuments(String(binder.id)));
        return Promise.all(nested).then((results) => documents.concat(...results));
    });
}

ds.queryDocuments({ fields: ["id"], where: "binder__v = true", limit: 1 }).then((resp) => {
    return resp.data.length ? getAllDocuments(String(resp.data[0].id)) : "No binders";
}).then(console.log, console.warn);
