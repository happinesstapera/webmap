var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelliteHybrid_1 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Hatfield_2 = new ol.format.GeoJSON();
var features_Hatfield_2 = format_Hatfield_2.readFeatures(json_Hatfield_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hatfield_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hatfield_2.addFeatures(features_Hatfield_2);
var lyr_Hatfield_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hatfield_2, 
                style: style_Hatfield_2,
                popuplayertitle: 'Hatfield',
                interactive: false,
                title: '<img src="styles/legend/Hatfield_2.png" /> Hatfield'
            });
var format_Whereweare_3 = new ol.format.GeoJSON();
var features_Whereweare_3 = format_Whereweare_3.readFeatures(json_Whereweare_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Whereweare_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Whereweare_3.addFeatures(features_Whereweare_3);
var lyr_Whereweare_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Whereweare_3, 
                style: style_Whereweare_3,
                popuplayertitle: 'Where we are',
                interactive: true,
                title: '<img src="styles/legend/Whereweare_3.png" /> Where we are'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleSatelliteHybrid_1.setVisible(true);lyr_Hatfield_2.setVisible(true);lyr_Whereweare_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleSatelliteHybrid_1,lyr_Hatfield_2,lyr_Whereweare_3];
lyr_Hatfield_2.set('fieldAliases', {'id': 'id', });
lyr_Whereweare_3.set('fieldAliases', {'id': 'id', 'Location': 'Location', });
lyr_Hatfield_2.set('fieldImages', {'id': 'TextEdit', });
lyr_Whereweare_3.set('fieldImages', {'id': 'TextEdit', 'Location': '', });
lyr_Hatfield_2.set('fieldLabels', {'id': 'no label', });
lyr_Whereweare_3.set('fieldLabels', {'id': 'no label', 'Location': 'no label', });
lyr_Whereweare_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});