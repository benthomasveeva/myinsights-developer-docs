// Monthly total treatments (TRx) compared with the previous month for the current account
ds.getDataForCurrentObject("account__v", "id").then((resp) => {
    let config = {
        table: "compass_total_treatments_monthly_summary_hcp__v",
        fields: [
            "product_name__v",
            "transaction_date__v",
            ds.sum("value__v", "total_treatments"),
            ds.sum("previous_value__v", "previous_total_treatments")
        ],
        where: ds.eq("account_id__v", resp.account__v.id),
        sort: [ds.desc("transaction_date__v"), ds.asc("product_name__v")],
        limit: 36
    };
    return ds.queryDataEngine(config);
}).then(console.log, console.warn);
