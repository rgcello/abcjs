//    abc_crescendo_element.js: Definition of the CrescendoElem class.

var CrescendoElem = function CrescendoElem(anchor1, anchor2, dir, positioning, part) {
	this.type = "CrescendoElem";
	// A hairpin that crosses a line break is drawn in two parts: "first" (to
	// the end of the line, opening halfway) and "last" (from the start of the
	// next line, finishing the opening). Undefined means the whole hairpin.
	this.part = part;
	this.anchor1 = anchor1; // must have a .x and a .parent property or be null (means starts at the "beginning" of the line - after keysig)
	this.anchor2 = anchor2; // must have a .x property or be null (means ends at the end of the line)
	this.dir = dir; // either "<" or ">"
	if (positioning === 'above')
		this.dynamicHeightAbove = 6;
	else
		this.dynamicHeightBelow = 6;
	this.pitch = undefined; // This will be set later
};

module.exports = CrescendoElem;
