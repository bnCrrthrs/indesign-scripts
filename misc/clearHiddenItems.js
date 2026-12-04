// clearHiddenItems.js
// Copyright (C) 2026 Ben Carruthers
// Licensed under the terms of the GNU GPL v3. More details below.

// Deletes any page item whose visibility is hidden

app.doScript(cleanPasteBoard, ScriptLanguage.JAVASCRIPT, void 0, UndoModes.ENTIRE_SCRIPT, "Clear hidden items");

function cleanPasteBoard() {
  var doc = app.activeDocument;
  if (!doc) return;

  var items = doc.allPageItems;
  var count = 0;
  var errors = 0;
  var ignoreLocked = undefined;

  for (var i = items.length - 1; i >= 0; i--) {
    var item = items[i];
    if (!item.isValid) continue;
    // var parent = item.parentPage;
    // if (parent !== null) continue;
    if (item.visible) continue;
    if (item.locked) {
      // || (item.hasOwnProperty("itemLayer") && item.itemLayer.locked)
      if (ignoreLocked === undefined) {
        ignoreLocked = confirm("Do you want to ignore locked layers?\nIf 'No', some will be unlocked");
      }
      if (ignoreLocked) continue;
      try {
        item.itemLayer.locked = false;
      } catch (e) {}
      try {
        item.locked = false;
      } catch (e) {}
    }
    try {
      item.remove();
      count++;
    } catch (e) {
      errors++;
    }
  }

  if (count) alert(count + " items deleted");
  if (errors) alert(errors + " errors");
}

/*
This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.
*/
