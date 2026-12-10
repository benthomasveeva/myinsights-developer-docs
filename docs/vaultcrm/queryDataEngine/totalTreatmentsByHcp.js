// Top 20 HCPs by total treatments (TRx) for company products
let config = {
    table: "compass_total_treatments_monthly_summary_hcp__v",
    fields: [
        "account_id__v",
        "npi__v",
        "product_name__v",
        ds.sum("value__v", "total_treatments")
    ],
    where: ds.eq("company_product_group__v", "TRUE"),
    sort: [ds.desc("total_treatments")],
    limit: 20
};
ds.queryDataEngine(config).then(console.log, console.warn);
