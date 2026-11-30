var sprintf = require('./sprintf');
var printPath = require('./print-path');
var roundNumber = require("./round-number");

function drawCrescendo(renderer, params, selectables) {
	if (params.pitch === undefined)
		window.console.error("Crescendo Element y-coordinate not set.");
	var y = renderer.calcY(params.pitch) + 4; // This is the top pixel to use (it is offset a little so that it looks good with the volume marks.)
	var height = 8;

	// TODO-PER: This is just a quick hack to make the dynamic marks not crash if they are mismatched. See the slur treatment for the way to get the beginning and end.
	var left = params.anchor1 ? params.anchor1.x : 0;
	var right = params.anchor2 ? params.anchor2.x : 800;

	// How open the hairpin is at its left and right ends (0 closed, 1 open).
	// A hairpin split across a line break opens halfway on the first line and
	// the rest of the way on the next (see CrescendoElem's part).
	var open = params.dir === "<" ? [0, 1] : [1, 0];
	if (params.part === "first") open = params.dir === "<" ? [0, 0.5] : [1, 0.5];
	if (params.part === "last") open = params.dir === "<" ? [0.5, 1] : [0.5, 0];
	var middle = y + height / 2;
	var el = drawLine(renderer,
		middle - open[0] * height / 2, middle - open[1] * height / 2,
		middle + open[0] * height / 2, middle + open[1] * height / 2,
		left, right);
	var startChar = (params.anchor1?.abcelem?.startChar) || -1;
	var endChar = (params.anchor1?.abcelem?.endChar) || -1;
	var anchorTwostartChar = (params.anchor2?.abcelem?.startChar) || -1;
	var anchorTwoEndChar = (params.anchor2?.abcelem?.endChar) || -1;
	selectables.wrapSvgEl({ el_type: "dynamicDecoration", startChar: startChar, endChar: endChar, anchorTwostartChar: anchorTwostartChar, anchorTwoEndChar: anchorTwoEndChar }, el);
	return [el];
}

var drawLine = function (renderer, y1, y2, y3, y4, left, right) {
	y1 = roundNumber(y1);
	y2 = roundNumber(y2);
	y3 = roundNumber(y3);
	y4 = roundNumber(y4);
	left = roundNumber(left);
	right = roundNumber(right);

	var pathString = sprintf("M %f %f L %f %f M %f %f L %f %f",
		left, y1, right, y2, left, y3, right, y4);
	return printPath(renderer, { path: pathString, highlight: "stroke", stroke: renderer.foregroundColor, 'class': renderer.controller.classes.generate('dynamics decoration'), "data-name": "dynamics" });
};

module.exports = drawCrescendo;
