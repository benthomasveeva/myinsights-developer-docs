// Open a CLM presentation directly to a key message.
// presentation_id__v of the CLM Presentation and media_file_name__v of the Key Message
ds.launchMediaForAccount("ACCOUNT_ID", "PRESENTATION_ID", "KEY_MESSAGE_MEDIA_FILE_NAME").then(console.log, console.warn);
