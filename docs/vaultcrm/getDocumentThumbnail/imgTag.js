// Show thumbnails for the first 5 documents, with a text fallback when there is none
ds.queryDocuments({ fields: ["id", "name__v"], where: "binder__v = false", limit: 5 }).then((resp) => {
    return Promise.all(resp.data.map((doc) => {
        return ds.getDocumentThumbnail(String(doc.id)).then((thumbnail) => {
            let element;
            if (thumbnail.data) {
                element = document.createElement("img");
                element.src = thumbnail.data;
                element.alt = doc.name__v;
            } else {
                element = document.createElement("p");
                element.textContent = doc.name__v + " (no thumbnail)";
            }
            document.body.appendChild(element);
        });
    }));
}).catch(console.warn);
