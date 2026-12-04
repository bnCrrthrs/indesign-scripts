// spaceAroundVertical.js
// Copyright (C) 2026 Ben Carruthers
// Licensed under the terms of the GNU GPL v3. More details below.

// Distributes selected objects with equal space between AND on either side

app.doScript(
  spaceAroundV,
  ScriptLanguage.JAVASCRIPT,
  void 0,
  UndoModes.ENTIRE_SCRIPT,
  "Vertical space around"
);

function spaceAroundV() {
  if (app.documents.length === 0 || app.selection.length === 0) return;
  var doc = app.activeDocument;
  var selection = app.selection;

  if (selection[0].parent.constructor.name === "Story") selection = selection[0].parentTextFrames;
  if (selection.length < 2) return;

  var topPoint = selection[0].geometricBounds[0];
  var bottomPoint = selection[0].geometricBounds[2];
  var actualHeight = bottomPoint - topPoint;

  for (var i = 1; i < selection.length; i++) {
    var item = selection[i];
    var T = item.geometricBounds[0];
    var B = item.geometricBounds[2];
    var iHeight = B - T;
    topPoint = Math.min(topPoint, T);
    bottomPoint = Math.max(bottomPoint, B);
    actualHeight += iHeight;
  }

  var span = bottomPoint - topPoint;
  var space = (span - actualHeight) / (selection.length + 1);

  if (space <= 0) {
    doc.distribute(selection, DistributeOptions.VERTICAL_SPACE, AlignDistributeBounds.ITEM_BOUNDS)
    return;
  }

  selection.sort(function(a, b) {
    return a.geometricBounds[0] - b.geometricBounds[0];
  })

  var y = topPoint;

  for (var i = 0; i < selection.length; i++) {
    item = selection[i];
    y += space;
    var x = item.geometricBounds[1];
    item.move([x,y]);
    y = item.geometricBounds[2];
  }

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
