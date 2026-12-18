var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

var format_parquesnac3857_2 = new ol.format.GeoJSON();
var features_parquesnac3857_2 = format_parquesnac3857_2.readFeatures(json_parquesnac3857_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_parquesnac3857_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parquesnac3857_2.addFeatures(features_parquesnac3857_2);
var lyr_parquesnac3857_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parquesnac3857_2, 
                style: style_parquesnac3857_2,
                popuplayertitle: 'parquesnac3857',
                interactive: true,
                title: '<img src="styles/legend/parquesnac3857_2.png" /> parquesnac3857'
            });
var format_rios3857_3 = new ol.format.GeoJSON();
var features_rios3857_3 = format_rios3857_3.readFeatures(json_rios3857_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rios3857_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rios3857_3.addFeatures(features_rios3857_3);
var lyr_rios3857_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rios3857_3, 
                style: style_rios3857_3,
                popuplayertitle: 'rios3857',
                interactive: true,
                title: '<img src="styles/legend/rios3857_3.png" /> rios3857'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_parquesnac3857_2.setVisible(true);lyr_rios3857_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_parquesnac3857_2,lyr_rios3857_3];
lyr_parquesnac3857_2.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Declaracio': 'Declaracio', 'Reclasific': 'Reclasific', 'Ampliacion': 'Ampliacion', 'Fecha de d': 'Fecha de d', 'Modificaci': 'Modificaci', });
lyr_rios3857_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Texto': 'Texto', 'Longitud': 'Longitud', 'Categoria': 'Categoria', 'Imagen': 'Imagen', 'Shape_Leng': 'Shape_Leng', });
lyr_parquesnac3857_2.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Declaracio': 'TextEdit', 'Reclasific': 'TextEdit', 'Ampliacion': 'TextEdit', 'Fecha de d': 'TextEdit', 'Modificaci': 'TextEdit', });
lyr_rios3857_3.set('fieldImages', {'OBJECTID': 'Range', 'Texto': 'TextEdit', 'Longitud': 'Range', 'Categoria': 'TextEdit', 'Imagen': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_parquesnac3857_2.set('fieldLabels', {'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Declaracio': 'no label', 'Reclasific': 'no label', 'Ampliacion': 'no label', 'Fecha de d': 'no label', 'Modificaci': 'no label', });
lyr_rios3857_3.set('fieldLabels', {'OBJECTID': 'no label', 'Texto': 'no label', 'Longitud': 'no label', 'Categoria': 'no label', 'Imagen': 'no label', 'Shape_Leng': 'no label', });
lyr_rios3857_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
