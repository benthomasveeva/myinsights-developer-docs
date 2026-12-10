// Authenticate an external request with an SSO access token
ds.getSSOAccessToken("sso_test__c").then((token) => {
    return ds.request({
        url: "https://api.example.com/data",
        headers: { "Authorization": "Bearer " + token }
    });
}).then(console.log, console.warn);
