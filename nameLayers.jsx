var activeDoc = app.activeDocument;
var i;

for ( i = 0; i < activeDoc.layers.length; i++ ) 
{
	var layer = activeDoc.layers[i];
	
	layer.visible = false;
}

app.redraw();

for ( i = 0; i < activeDoc.layers.length; i++ ) 
{
	var layer = activeDoc.layers[i];
	
	layer.visible = true;
	app.redraw();
	
	var newName = prompt("Mets ici le nom du calque ?", "Nouveau nom");
	
	if(newName)
	layer.name = newName;
	
	layer.visible = false;
	app.redraw();
}

for ( i = 0; i < activeDoc.layers.length; i++ ) 
{
	var layer = activeDoc.layers[i];
	
	layer.visible = true;
}