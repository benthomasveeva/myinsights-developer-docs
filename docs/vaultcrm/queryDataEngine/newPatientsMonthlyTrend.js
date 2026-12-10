// Monthly new patients (NBRx) per product, labeled "YYYY-M", for 2025
let config = {
    table: "compass_new_patients_monthly_summary_product__v",
    fields: [
        "product_name__v",
        "transaction_date__v",
        ds.concat(["transaction_year__v", ds.quote("-"), "transaction_month__v"], "year_month"),
        ds.sum("value__v", "new_patients")
    ],
    where: ds.between("transaction_date__v", "2025-01-01", "2025-12-01"),
    sort: [ds.asc("transaction_date__v"), ds.asc("product_name__v")]
};
ds.queryDataEngine(config).then(console.log, console.warn);
