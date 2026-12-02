// Deploy this script as a web app that executes as you and is accessible to anyone.
const REQUEST_EMAIL = "kfgamer578@gmail.com";

function doGet(e) {
  const callback = String((e.parameter && e.parameter.callback) || "");
  if (!/^requestApiCallback\d+$/.test(callback)) {
    return ContentService.createTextOutput("Invalid callback.");
  }

  try {
    if (String(e.parameter.action || "") !== "add") {
      throw new Error("Unknown request action.");
    }

    sendRequest_(e.parameter.title, e.parameter.artist);
    return jsonp_(callback, { success: true });
  } catch (error) {
    return jsonp_(callback, { error: error.message });
  }
}

function sendRequest_(title, artist) {
  const cleanTitle = String(title || "").trim();
  const cleanArtist = String(artist || "").trim();
  if (!cleanTitle || !cleanArtist || cleanTitle.length > 120 || cleanArtist.length > 120) {
    throw new Error("Enter a song title and artist, up to 120 characters each.");
  }

  MailApp.sendEmail({
    to: REQUEST_EMAIL,
    subject: "New drum cover song request",
    body: "A viewer submitted a song request:\n\nSong: " + cleanTitle + "\nArtist: " + cleanArtist
  });
}

function jsonp_(callback, value) {
  const json = JSON.stringify(value).replace(/</g, "\\u003c");
  return ContentService.createTextOutput(callback + "(" + json + ");")
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
