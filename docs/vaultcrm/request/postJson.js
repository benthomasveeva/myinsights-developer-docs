// Send JSON to an external application. Stringify the body for the Browser platform.
let config = {
    url: "https://jsonplaceholder.typicode.com/posts",
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Hello from X-Pages", userId: 1 })
};
ds.request(config).then((resp) => {
    console.log(JSON.parse(resp.data));
}, console.warn);
