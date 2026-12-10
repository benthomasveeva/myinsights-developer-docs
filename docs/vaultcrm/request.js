// The external application must allow cross-origin requests from Vault CRM
let config = {
    url: "https://jsonplaceholder.typicode.com/todos/1",
    method: "GET",
    headers: { "Accept": "application/json" },
    timeout: 30
};
ds.request(config).then((resp) => {
    console.log(JSON.parse(resp.data));
}, console.warn);
