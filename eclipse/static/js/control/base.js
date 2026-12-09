function BaseControl(type) {
	this.TYPE = type;
	
	this.ui = null;
}

BaseControl.prototype.TYPE = "BaseControl";

BaseControl.prototype.create = function(wrapper) {
};

BaseControl.prototype.getHandler = function() {
	return null;
};

BaseControl.prototype.getName = function() {
	return "base";
};

BaseControl.prototype.usePanelWrapper = function() {
	return true;
};

