// Build a Google Maps link to the device's current location
ds.getCurrentPosition().then((resp) => {
    let { latitude, longitude, accuracy } = resp.coordinates;
    console.log(`https://www.google.com/maps?q=${latitude},${longitude} (accurate to ${accuracy}m)`);
}, console.warn);
