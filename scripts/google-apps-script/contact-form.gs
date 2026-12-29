/**
 * FlexerLabs Contact Form -> Google Sheets Webhook (Google Apps Script)
 *
 * Setup instructions:
 * 1. Open your Google Sheet and go to: Extensions -> Apps Script.
 * 2. Replace the contents of Code.gs with this entire file and save.
 * 3. (Optional) Change SHEET_NAME below if you want a different tab name.
 * 4. (Recommended) In Project Settings -> Script Properties, add:
 *      Key:   CONTACT_WEBHOOK_SECRET
 *      Value: a long random string
 *    Then set GOOGLE_APPS_SCRIPT_SECRET to the exact same value in .env.local.
 * 5. Run `testAppendRow` once from the editor toolbar to authorize permissions
 *    and confirm the header row + test entry are created.
 * 6. Click Deploy -> New deployment -> Select type: Web app
 *      - Description: FlexerLabs Contact Form
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 7. Copy the Web app URL (ends with /exec) and set it as
 *    GOOGLE_APPS_SCRIPT_URL in .env.local and your production host.
 *
 * Note: Whenever you edit this script later, create a NEW deployment version
 * (Deploy -> Manage deployments -> Edit -> Version: New version -> Deploy).
 */

var SHEET_NAME = "Leads";

var HEADERS = [
  "Timestamp",
  "Full Name",
  "Email",
  "Company",
  "Service Scope",
  "Timeline",
  "Details",
  "Source",
];

function doGet() {
  return jsonResponse({
    ok: true,
    status: "FlexerLabs contact form webhook is live",
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();

  try {
    // Wait up to 10 seconds to prevent concurrent row overwrites.
    lock.waitLock(10000);

    var payload = parsePayload(e);
    if (!payload) {
      return jsonResponse({ ok: false, error: "Invalid request payload." });
    }

    // Optional shared-secret check (configured via Script Properties).
    var expectedSecret = PropertiesService.getScriptProperties().getProperty(
      "CONTACT_WEBHOOK_SECRET"
    );
    if (expectedSecret && !safeEqual(String(payload.secret || ""), expectedSecret)) {
      return jsonResponse({ ok: false, error: "Unauthorized request." });
    }

    var fullName = String(payload.fullName || "").trim();
    var email = String(payload.email || "").trim();
    var company = String(payload.company || "").trim();
    var serviceScope = String(payload.serviceScope || "").trim();
    var timeline = String(payload.timeline || "").trim();
    var details = String(payload.details || "").trim();
    var source = String(payload.source || "website").trim();

    if (fullName.length < 2) {
      return jsonResponse({ ok: false, error: "Full name is required." });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ ok: false, error: "Valid email is required." });
    }

    if (!serviceScope) {
      return jsonResponse({ ok: false, error: "Service scope is required." });
    }

    if (!timeline) {
      return jsonResponse({ ok: false, error: "Timeline is required." });
    }

    if (details.length < 20) {
      return jsonResponse({
        ok: false,
        error: "Project details must be at least 20 characters.",
      });
    }

    var sheet = getOrCreateSheet();
    var timestamp = new Date().toISOString();

    sheet.appendRow([
      timestamp,
      sanitizeCell(fullName),
      sanitizeCell(email),
      sanitizeCell(company),
      sanitizeCell(serviceScope),
      sanitizeCell(timeline),
      sanitizeCell(details),
      sanitizeCell(source),
    ]);

    return jsonResponse({
      ok: true,
      row: sheet.getLastRow(),
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : "Unexpected server error.",
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Run this manually once inside the Apps Script editor to verify permissions
 * and confirm rows append correctly. Delete the test row afterwards if desired.
 */
function testAppendRow() {
  var fakeEvent = {
    postData: {
      contents: JSON.stringify({
        fullName: "Test User",
        email: "test@example.com",
        company: "Example Co",
        serviceScope: "General Technical Advisory",
        timeline: "Exploratory / planning ahead",
        details: "This is a test submission created by testAppendRow() in Apps Script.",
        source: "apps-script-test",
        secret:
          PropertiesService.getScriptProperties().getProperty(
            "CONTACT_WEBHOOK_SECRET"
          ) || "",
      }),
    },
  };

  var result = doPost(fakeEvent);
  Logger.log(result.getContent());
}

function getOrCreateSheet() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function parsePayload(e) {
  if (!e) {
    return null;
  }

  if (e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_err) {
      // Fall back to URL-encoded form parameters if JSON parsing fails.
    }
  }

  if (e.parameter && Object.keys(e.parameter).length > 0) {
    return e.parameter;
  }

  return null;
}

/**
 * Mitigates CSV / spreadsheet formula injection when cells start with =, +, -, @, tab, or CR.
 */
function sanitizeCell(value) {
  var str = String(value || "");
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function safeEqual(a, b) {
  if (a.length !== b.length) {
    return false;
  }
  var diff = 0;
  for (var i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}
