function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("AmoCRM")
    .addItem("Синхронизировать сделку", "showConfirmDialog")
    .addToUi();
}

function onInstall(e) {
  onOpen(e);
}

function confirmAndSyncAll() {
  var ui = SpreadsheetApp.getUi();
  var response = ui.alert(
    "Подтверждение",
    "Вы уверены, что хотите синхронизировать ВСЕ сделки с AmoCRM?",
    ui.ButtonSet.YES_NO
  );

  if (response == ui.Button.YES) {
    syncAllLeads();
  }
}

function showConfirmDialog() {
  var ui = SpreadsheetApp.getUi();
  var response = ui.alert(
    "Подтверждение",
    "Вы уверены, что хотите синхронизировать сделку с AmoCRM?",
    ui.ButtonSet.YES_NO
  );

  if (response == ui.Button.YES) {
    syncWithAmo();
  }
}

function syncWithAmo() {
  var sheet   = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var row     = sheet.getActiveRange().getRow();
  var sheetId = sheet.getSheetId();

  var leadId = sheet.getRange(row, 7).getValue();
  var name   = sheet.getRange(row, 1).getValue();
  var phone  = sheet.getRange(row, 5).getValue();
  var email  = sheet.getRange(row, 6).getValue();
  var price = sheet.getRange(row, 2).getValue();
  var company = sheet.getRange(row, 3).getValue();
  var contact = sheet.getRange(row, 4).getValue();

  var url = __URL__;

  var sendData = {
    payload: {
      leadId,
      name,
      price,
      phone,
      email,
      company,
      contact
    }
  };

  if (!leadId) {
    sendData['row'] = row;
    sendData['sheetId'] = sheetId;
  }

  var payload = JSON.stringify(sendData);

  var options = {
    "method": "post",
    "headers": {
      "Content-Type": "application/json"
    },
    "payload": payload
  };

  var response = UrlFetchApp.fetch(url, options);
  SpreadsheetApp.getUi().alert("Задача принята!");
}
