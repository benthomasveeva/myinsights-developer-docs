// Total treatments (TRx) per product, summed across every month in the table
let config = {
    table: "compass_total_treatments_monthly_summary_product__v",
    fields: [
        "product_name__v",
        ds.sum("value__v", "total_treatments")
    ],
    sort: [ds.desc("total_treatments")],
    limit: 10
};
ds.queryDataEngine(config).then(console.log, console.warn);
