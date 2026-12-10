// Newly diagnosed patients per diagnosis market and HCP specialty in selected states
let config = {
    table: "compass_diagnosed_patients__v",
    fields: [
        "diagnosis_market_name__v",
        "hcp_specialty_1__v",
        ds.countDistinct("record_id__v", "diagnoses")
    ],
    where: ds.allOf([
        ds.eq("new_flag__v", "New"),
        ds.in_("patient_state__v", ["FL", "GA", "NC"]),
        ds.isNotNull("account_id__v")
    ]),
    sort: [ds.desc("diagnoses")],
    limit: 50
};
ds.queryDataEngine(config).then(console.log, console.warn);
