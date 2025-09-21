var LayerRenamer, layerRenamer;

LayerRenamer = (function() {
  function LayerRenamer() {
    if (app.activeDocument.selection.length > 0) {
      this.replacements = prompt("Enter new name prefix", "new name");
      
      this.renameLayers(app.activeDocument.selection);
    } else {
      alert("Select the layers you would like to be renamed");
    }
  }

  LayerRenamer.prototype.renameLayers = function(layers) {
    var layer, name, _i, _len, _results;
    _results = [];
    for (_i = 0, _len = layers.length; _i < _len; _i++) {
      layer = layers[_i];
      layer = layer.parent;
      name = layer.name;
      _results.push(layer.name =   this.replacements+_i );
    }
    return _results;
  };

  return LayerRenamer;

})();

layerRenamer = new LayerRenamer();
