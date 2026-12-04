// spaceAroundHorizontal.js
// Copyright (C) 2026 Ben Carruthers
// Licensed under the terms of the GNU GPL v3. More details below.

// Distributes selected objects with equal space between AND on either side

app.doScript(
  spaceAround,
  ScriptLanguage.JAVASCRIPT,
  void 0,
  UndoModes.ENTIRE_SCRIPT,
  "Horizontal space around"
);

function spaceAround() {
  if (app.documents.length === 0 || app.selection.length === 0) return;
  var doc = app.activeDocument;
  var selection = app.selection;

  if (selection[0].parent.constructor.name === "Story") selection = selection[0].parentTextFrames;
  if (selection.length < 2) return;

  var leftPoint = selection[0].geometricBounds[1];
  var rightPoint = selection[0].geometricBounds[3];
  var actualWidth = rightPoint - leftPoint;

  for (var i = 1; i < selection.length; i++) {
    var item = selection[i];
    var L = item.geometricBounds[1];
    var R = item.geometricBounds[3];
    var iWidth = R - L;
    leftPoint = Math.min(leftPoint, L);
    rightPoint = Math.max(rightPoint, R);
    actualWidth += iWidth;
  }

  var span = rightPoint - leftPoint;
  var space = (span - actualWidth) / (selection.length + 1);

  if (space <= 0) {
    doc.distribute(selection, DistributeOptions.HORIZONTAL_SPACE, AlignDistributeBounds.ITEM_BOUNDS)
    return;
  }

  selection.sort(function(a, b) {
    return a.geometricBounds[1] - b.geometricBounds[1];
  })

  var x = leftPoint;

  for (var i = 0; i < selection.length; i++) {
    item = selection[i];
    x += space;
    var y = item.geometricBounds[0];
    item.move([x,y]);
    x = item.geometricBounds[3];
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
