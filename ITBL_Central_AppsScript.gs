/**
 * ITBL Central Control — Google Apps Script (Web App)  v8
 * Deploy: Extensions > Apps Script > paste > Deploy > New deployment > Web app
 *         Execute as: Me   |   Who has access: Anyone
 * Mail: owner e-mail + ADMIN_EMAIL (auto) + optional script property ALLOWED_TO (comma list) may receive codes.
 * First time: run doPost once / Deploy and click Authorize (needs 'send email').
 * After ANY change: Deploy > Manage deployments > Edit > Version: New version > Deploy.
 */
var VER = 8;
var DEFAULT_PW = 'fr';
var DEFAULT_SHEET_ID = '1ds7YKJJr_6doOgHAGEtLa9BotEh90_oCAI5Cpj2gUrs';
var KEEP_MS = 72 * 60 * 60 * 1000;
var CHUNK = 40000;
var TCOLS = ['t', 'ip', 'kind', 'local', 'location', 'isp', 'asn', 'device', 'browser', 'screen', 'bdTime'];
var SCOLS = ['key', 'part', 'value', 'updated'];
var DCOLS = ['t', 'event', 'file', 'type', 'size', 'msg', 'who', 'ip', 'bdTime'];
var PWLCOLS = ['t', 'event', 'result', 'email', 'attempt', 'details', 'bdTime'];

function P_() { return PropertiesService.getScriptProperties(); }
function pw_() { return P_().getProperty('PW') || DEFAULT_PW; }
function ss_() {
  var id = P_().getProperty('SHEET_ID') || DEFAULT_SHEET_ID;
  if (id) return SpreadsheetApp.openById(id);
  var a = SpreadsheetApp.getActiveSpreadsheet();
  if (a) return a;
  var n = SpreadsheetApp.create('ITBL Central Control');
  P_().setProperty('SHEET_ID', n.getId());
  return n;
}
function tab_(name, cols) {
  var s = ss_(), t = s.getSheetByName(name);
  if (!t) t = s.insertSheet(name);
  var h = t.getRange(1, 1, 1, cols.length);
  h.setNumberFormat('@');
  var cur = h.getValues()[0].join('|');
  if (cur !== cols.join('|')) { h.setValues([cols]); t.setFrozenRows(1); }
  return t;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function maskEmail_(email) {
  email = String(email || '').trim();
  var p = email.split('@');
  if (p.length !== 2) return '';
  return (p[0].charAt(0) || '*') + '***@' + p[1];
}
/* Password reset audit: never store reset codes or passwords in the sheet. */
function logPwReset_(event, result, email, attempt, details) {
  try {
    var t = tab_('PasswordLog', PWLCOLS), row = t.getLastRow() + 1;
    var now = new Date().toISOString();
    var vals = [now, String(event || ''), String(result || ''), maskEmail_(email),
      String(attempt == null ? '' : attempt), String(details || '').substring(0, 240),
      bdFmt_(now)];
    var r = t.getRange(row, 1, 1, PWLCOLS.length);
    r.setNumberFormat('@');
    r.setValues([vals]);
    SpreadsheetApp.flush();
  } catch (e) {
    /* Logging failure must not expose or interrupt the reset flow. */
    console.error('PasswordLog write failed: ' + e);
  }
}


function readSettings_() {
  var t = tab_('Settings', SCOLS), n = t.getLastRow(), map = {}, items = {};
  if (n < 2) return items;
  var v = t.getRange(2, 1, n - 1, 4).getValues();
  for (var i = 0; i < v.length; i++) {
    var k = String(v[i][0]); if (!k) continue;
    var e = map[k] || (map[k] = { parts: [], t: '' });
    e.parts[Number(v[i][1]) || 0] = String(v[i][2]); e.t = String(v[i][3]);
  }
  Object.keys(map).forEach(function (k) { items[k] = { v: map[k].parts.join(''), t: map[k].t }; });
  return items;
}
function writeSettings_(changes) {
  var t = tab_('Settings', SCOLS), n = t.getLastRow(), keep = [], now = new Date().toISOString();
  if (n >= 2) {
    var v = t.getRange(2, 1, n - 1, 4).getValues();
    for (var i = 0; i < v.length; i++) if (!Object.prototype.hasOwnProperty.call(changes, String(v[i][0]))) keep.push(v[i]);
  }
  Object.keys(changes).forEach(function (k) {
    var val = String(changes[k]);
    if (val === '') return;
    for (var p = 0, c = 0; p < val.length; p += CHUNK, c++) keep.push([k, c, val.substr(p, CHUNK), now]);
  });
  if (n >= 2) t.getRange(2, 1, n - 1, 4).clearContent();
  if (keep.length) { var r = t.getRange(2, 1, keep.length, 4); r.setNumberFormat('@'); r.setValues(keep.map(function (x) { return [String(x[0]), String(x[1]), String(x[2]), String(x[3])]; })); }
}
function trackRows_() {
  var t = tab_('Tracking', TCOLS), n = t.getLastRow(), rows = [], cut = Date.now() - KEEP_MS, keep = [], changed = false;
  if (n < 2) return rows;
  var v = t.getRange(2, 1, n - 1, TCOLS.length).getDisplayValues();
  for (var i = 0; i < v.length; i++) {
    var r = {}; for (var c = 0; c < TCOLS.length; c++) r[TCOLS[c]] = String(v[i][c]);
    var ts = new Date(r.t).getTime();
    if (isNaN(ts) || ts >= cut) { rows.push(r); keep.push(v[i]); } else changed = true;
  }
  if (changed) {
    t.getRange(2, 1, n - 1, TCOLS.length).clearContent();
    if (keep.length) { var g = t.getRange(2, 1, keep.length, TCOLS.length); g.setNumberFormat('@'); g.setValues(keep); }
  }
  return rows;
}
function bdFmt_(iso) {
  var d = new Date(iso); if (isNaN(d.getTime())) d = new Date();
  return Utilities.formatDate(d, 'Asia/Dhaka', 'dd MMM yyyy, hh:mm:ss a') + ' (BDT, UTC+6)';
}
function addTrack_(b) {
  b.bdTime = bdFmt_(b.t);
  var t = tab_('Tracking', TCOLS), row = t.getLastRow() + 1;
  var g = t.getRange(row, 1, 1, TCOLS.length);
  g.setNumberFormat('@');
  g.setValues([TCOLS.map(function (k) { return String(b[k] == null ? '' : b[k]); })]);
  SpreadsheetApp.flush();
}

function driveRows_() {
  var t = tab_('DriveLog', DCOLS), n = t.getLastRow(), rows = [], cut = Date.now() - KEEP_MS, keep = [], changed = false;
  if (n < 2) return rows;
  var v = t.getRange(2, 1, n - 1, DCOLS.length).getDisplayValues();
  for (var i = 0; i < v.length; i++) {
    var r = {}; for (var c = 0; c < DCOLS.length; c++) r[DCOLS[c]] = String(v[i][c]);
    var ts = new Date(r.t).getTime();
    if (isNaN(ts) || ts >= cut) { rows.push(r); keep.push(v[i]); } else changed = true;
  }
  if (changed) {
    t.getRange(2, 1, n - 1, DCOLS.length).clearContent();
    if (keep.length) { var g = t.getRange(2, 1, keep.length, DCOLS.length); g.setNumberFormat('@'); g.setValues(keep); }
  }
  return rows;
}
function addDrive_(b) {
  b.bdTime = bdFmt_(b.t);
  var t = tab_('DriveLog', DCOLS), row = t.getLastRow() + 1;
  var g = t.getRange(row, 1, 1, DCOLS.length);
  g.setNumberFormat('@');
  g.setValues([DCOLS.map(function (k) { return String(b[k] == null ? '' : b[k]); })]);
  SpreadsheetApp.flush();
}

function sendOk_(v) {
  v = String(v || '').toLowerCase().trim(); if (!v) return false;
  var l = [Session.getEffectiveUser().getEmail(), P_().getProperty('ADMIN_EMAIL') || ''].concat(String(P_().getProperty('ALLOWED_TO') || '').split(','));
  for (var i = 0; i < l.length; i++) if (String(l[i]).toLowerCase().trim() === v) return true;
  return false;
}
function sms_(to, msg) {
  var u = P_().getProperty('SMS_URL'); if (!u || !sendOk_(to)) return false;
  return UrlFetchApp.fetch(u.replace('{to}', encodeURIComponent(to)).replace('{msg}', encodeURIComponent(msg)), { muteHttpExceptions: true }).getResponseCode() < 300;
}
function dec_(v, t) {
  if (t === 'base64') return Utilities.newBlob(Utilities.base64Decode(v)).getDataAsString();
  if (t === 'url') return decodeURIComponent(v);
  if (t === 'hex') { var b = []; for (var i = 0; i < v.length; i += 2) { var n = parseInt(v.substr(i, 2), 16); b.push(n > 127 ? n - 256 : n); } return Utilities.newBlob(b).getDataAsString(); }
  return v;
}
function doGet(e) {
  var a = (e && e.parameter && e.parameter.action) || 'ping';
  try {
    if (a === 'settings') return out_({ success: true, ver: VER, items: readSettings_() });
    if (a === 'list') { var r = trackRows_(); return out_({ success: true, ver: VER, rows: r }); }
    if (a === 'drivelist') { return out_({ success: true, ver: VER, rows: driveRows_() }); }
    var s = ss_(); tab_('Settings', SCOLS); var tt = tab_('Tracking', TCOLS); tab_('PasswordLog', PWLCOLS);
    return out_({ success: true, ok: true, service: 'ITBL test', ping: true, drivelog: true, ver: VER, sheetName: s.getName(), sheetUrl: s.getUrl(), sheetId: s.getId(), tracked: Math.max(0, tt.getLastRow() - 1) });
  } catch (err) { return out_({ success: false, ver: VER, message: String(err) }); }
}

function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var b = JSON.parse((e.postData && e.postData.contents) || '{}');
    if (!b.action) { addTrack_(b); return out_({ success: true, ver: VER }); }
    if (b.action === 'drivelog') { addDrive_(b); return out_({ success: true, ver: VER }); }
    if (b.action === 'sendmail') {
      if (!sendOk_(b.to)) return out_({ ok: false, message: 'Recipient not allowed (owner / admin e-mail / ALLOWED_TO only)' });
      MailApp.sendEmail(b.to, b.subject || 'ITBL', b.body || ''); return out_({ ok: true, success: true, sent: true });
    }
    if (b.action === 'sendsms') { var so = sms_(b.to, b.body || ''); return out_({ ok: so, message: so ? 'sent' : 'SMS not sent: check SMS_URL / allowed list' }); }
    if (b.action === 'itbltest') {
      var tx = 'ITBL test: ' + dec_(b.encoded || '', b.encoding || 'none'), ml = false;
      if (sendOk_(b.email)) { MailApp.sendEmail(b.email, 'ITBL App URL test', tx); ml = true; }
      var sm = sms_(b.phone, tx);
      return out_({ ok: ml || sm, emailSent: ml, smsSent: sm, message: (ml || sm) ? 'sent' : 'Nothing sent: e-mail must be owner / admin / ALLOWED_TO' });
    }
    if (b.action === 'pwreset_send') {
      var now = Date.now(), last = Number(P_().getProperty('RSTT') || 0);
      var to = Session.getEffectiveUser().getEmail();
      if (now - last < 60000) {
        logPwReset_('reset_code_request', 'blocked_rate_limit', to, '', 'Request throttled; minimum interval is 60 seconds');
        return out_({ success: false, rate: true, message: 'Please wait a minute before asking for another code.' });
      }
      if (!to) {
        logPwReset_('reset_code_request', 'failed_no_owner_email', '', '', 'Effective user email unavailable');
        return out_({ success: false, message: 'The script owner e-mail is not available.' });
      }
      var c = String(100000 + Math.floor(Math.random() * 900000));
      P_().setProperty('RST', Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, c)) + '|' + (now + 600000));
      P_().setProperty('RSTT', String(now)); P_().setProperty('RSTN', '0');
      try {
        MailApp.sendEmail(to, 'ITBL settings password reset code', 'Your ITBL settings password reset code is: ' + c + '. It expires in 10 minutes. If you did not request it, ignore this e-mail.');
        logPwReset_('reset_code_request', 'sent', to, 0, 'Reset code email sent; code not stored in log');
        return out_({ success: true, sentTo: to.charAt(0) + '***' + to.substring(to.indexOf('@')) });
      } catch (mailErr) {
        logPwReset_('reset_code_request', 'failed_email_send', to, 0, String(mailErr));
        return out_({ success: false, message: 'Could not send reset email: ' + String(mailErr) });
      }
    }
    if (b.action === 'pwreset_confirm') {
      var r = String(P_().getProperty('RST') || '').split('|'), tries = Number(P_().getProperty('RSTN') || 0) + 1;
      var resetEmail = Session.getEffectiveUser().getEmail();
      P_().setProperty('RSTN', String(tries));
      var h = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(b.code || '')));
      if (!r[0] || Date.now() > Number(r[1]) || tries > 5 || h !== r[0]) {
        logPwReset_('reset_code_verify', 'failed_invalid_or_expired', resetEmail, tries, 'Invalid, expired, missing code, or attempt limit exceeded');
        if (tries >= 5) P_().deleteProperty('RST');
        return out_({ success: false, badcode: true, message: 'The code is wrong or has expired.' });
      }
      if (String(b.newpw || '').length < 6) {
        logPwReset_('reset_password_change', 'failed_password_too_short', resetEmail, tries, 'New password rejected: minimum length is 6');
        return out_({ success: false, message: 'Password must be at least 6 characters.' });
      }
      P_().setProperty('PW', String(b.newpw)); P_().deleteProperty('RST');
      logPwReset_('reset_password_change', 'success', resetEmail, tries, 'Password changed; password value not stored');
      return out_({ success: true });
    }
    if (b.action === 'userset') {
      /* v8: login account change. Allowed when no account exists yet, when the sender saw the current server version
         (prevHash), or when the settings password is right. So a password change works from ANY browser. */
      var nu = b.user || {};
      if (!nu.email || !nu.hash) return out_({ success: false, message: 'Invalid user' });
      var cur = null;
      try { var it = readSettings_().itblAuthUser; cur = it && it.v ? JSON.parse(it.v) : null; } catch (x) {}
      var okSet = !cur || String(cur.hash) === String(b.prevHash || '') || b.pw === pw_();
      if (!okSet) return out_({ success: false, conflict: true, message: 'The account was changed from another device. Pull the latest account first.' });
      P_().setProperty('ADMIN_EMAIL', String(nu.email));
      writeSettings_({ itblAuthUser: JSON.stringify(nu) });
      return out_({ success: true, ver: VER });
    }
    if (b.pw !== pw_()) return out_({ success: false, wrong: true });
    if (b.action === 'verify') return out_({ success: true });
    if (b.action === 'setpw') { P_().setProperty('PW', String(b.newpw)); return out_({ success: true }); }
    if (b.action === 'set') { try { var au = JSON.parse((b.items || {}).itblAuthUser || 'null'); if (au && au.email) P_().setProperty('ADMIN_EMAIL', String(au.email)); } catch (x) {} writeSettings_(b.items || {}); return out_({ success: true }); }
    if (b.action === 'setsheet') {
      var m = String(b.sheet || '').match(/[-\w]{25,}/); if (!m) return out_({ success: false, message: 'Invalid Google Sheet link / ID' });
      var s = SpreadsheetApp.openById(m[0]); P_().setProperty('SHEET_ID', m[0]);
      tab_('Settings', SCOLS); tab_('Tracking', TCOLS);
      return out_({ success: true, sheetName: s.getName(), sheetUrl: s.getUrl(), sheetId: m[0] });
    }
    return out_({ success: false, message: 'Unknown action' });
  } catch (err) { return out_({ success: false, message: String(err) }); }
  finally { lock.releaseLock(); }
}
