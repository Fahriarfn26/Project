var wms_layers = [];


        var lyr_GoogleSatelite_0 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var lyr_LandAreaKarawang57Ha_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Land Area Karawang 5.7 Ha<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/LandAreaKarawang57Ha_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [11944989.173534, -701575.677719, 11945519.676920, -700881.879694]
        })
    });
var format_ssland_area_karawang_2 = new ol.format.GeoJSON();
var features_ssland_area_karawang_2 = format_ssland_area_karawang_2.readFeatures(json_ssland_area_karawang_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ssland_area_karawang_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ssland_area_karawang_2.addFeatures(features_ssland_area_karawang_2);
var lyr_ssland_area_karawang_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ssland_area_karawang_2, 
                style: style_ssland_area_karawang_2,
                popuplayertitle: 'ss — land_area_karawang',
                interactive: true,
                title: '<img src="styles/legend/ssland_area_karawang_2.png" /> ss — land_area_karawang'
            });

lyr_GoogleSatelite_0.setVisible(true);lyr_LandAreaKarawang57Ha_1.setVisible(true);lyr_ssland_area_karawang_2.setVisible(true);
var layersList = [lyr_GoogleSatelite_0,lyr_LandAreaKarawang57Ha_1,lyr_ssland_area_karawang_2];
lyr_ssland_area_karawang_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_ssland_area_karawang_2.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_ssland_area_karawang_2.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_ssland_area_karawang_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});