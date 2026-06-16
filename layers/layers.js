var wms_layers = [];


        var lyr_ESRIGraydark_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (dark)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Maailmankartta_1 = new ol.format.GeoJSON();
var features_Maailmankartta_1 = format_Maailmankartta_1.readFeatures(json_Maailmankartta_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Maailmankartta_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Maailmankartta_1.addFeatures(features_Maailmankartta_1);
var lyr_Maailmankartta_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Maailmankartta_1, 
                style: style_Maailmankartta_1,
                popuplayertitle: 'Maailmankartta',
                interactive: false,
                title: '<img src="styles/legend/Maailmankartta_1.png" /> Maailmankartta'
            });
var format_Hubviivat_2 = new ol.format.GeoJSON();
var features_Hubviivat_2 = format_Hubviivat_2.readFeatures(json_Hubviivat_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hubviivat_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hubviivat_2.addFeatures(features_Hubviivat_2);
var lyr_Hubviivat_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hubviivat_2, 
                style: style_Hubviivat_2,
                popuplayertitle: 'Hub-viivat',
                interactive: false,
                title: '<img src="styles/legend/Hubviivat_2.png" /> Hub-viivat'
            });
var format_Airportsdata_3 = new ol.format.GeoJSON();
var features_Airportsdata_3 = format_Airportsdata_3.readFeatures(json_Airportsdata_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Airportsdata_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Airportsdata_3.addFeatures(features_Airportsdata_3);
var lyr_Airportsdata_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Airportsdata_3, 
                style: style_Airportsdata_3,
                popuplayertitle: 'Airports data',
                interactive: true,
    title: 'Airports data<br />\
    <img src="styles/legend/Airportsdata_3_0.png" /> 1 - 2<br />\
    <img src="styles/legend/Airportsdata_3_1.png" /> 2 - 5<br />\
    <img src="styles/legend/Airportsdata_3_2.png" /> 5 - 9<br />\
    <img src="styles/legend/Airportsdata_3_3.png" /> 9 - 28<br />\
    <img src="styles/legend/Airportsdata_3_4.png" /> 28 - 90<br />\
    <img src="styles/legend/Airportsdata_3_5.png" /> 90 - 143<br />\
    <img src="styles/legend/Airportsdata_3_6.png" /> 143 - 202<br />' });

lyr_ESRIGraydark_0.setVisible(true);lyr_Maailmankartta_1.setVisible(true);lyr_Hubviivat_2.setVisible(true);lyr_Airportsdata_3.setVisible(true);
var layersList = [lyr_ESRIGraydark_0,lyr_Maailmankartta_1,lyr_Hubviivat_2,lyr_Airportsdata_3];
lyr_Maailmankartta_1.set('fieldAliases', {'fid': 'fid', 'iso_a2': 'iso_a2', 'NAME': 'NAME', 'FIPS_10_': 'FIPS_10_', 'ISO_A3': 'ISO_A3', 'WB_A2': 'WB_A2', 'WB_A3': 'WB_A3', });
lyr_Hubviivat_2.set('fieldAliases', {'fid': 'fid', 'source_airport': 'source_airport', 'name_source': 'name_source', 'route_id': 'route_id', 'fid_2': 'fid_2', 'destination_airport': 'destination_airport', 'name_destination': 'name_destination', 'route_id_2': 'route_id_2', });
lyr_Airportsdata_3.set('fieldAliases', {'fid': 'fid', 'destination_airport': 'destination_airport', 'routes_count': 'routes_count', 'Australia_field_1': 'Australia_field_1', 'Australia_field_2': 'Australia_field_2', 'Australia_field_3': 'Australia_field_3', 'Australia_field_4': 'Australia_field_4', 'Australia_field_6': 'Australia_field_6', 'Australia_field_7': 'Australia_field_7', 'Australia_field_8': 'Australia_field_8', 'Australia_field_9': 'Australia_field_9', 'Australia_field_10': 'Australia_field_10', 'Australia_field_11': 'Australia_field_11', 'Australia_field_12': 'Australia_field_12', 'Australia_field_13': 'Australia_field_13', 'Australia_field_14': 'Australia_field_14', });
lyr_Maailmankartta_1.set('fieldImages', {'fid': 'TextEdit', 'iso_a2': 'TextEdit', 'NAME': 'TextEdit', 'FIPS_10_': 'TextEdit', 'ISO_A3': 'TextEdit', 'WB_A2': 'TextEdit', 'WB_A3': 'TextEdit', });
lyr_Hubviivat_2.set('fieldImages', {'fid': 'TextEdit', 'source_airport': 'TextEdit', 'name_source': 'TextEdit', 'route_id': 'TextEdit', 'fid_2': 'TextEdit', 'destination_airport': 'TextEdit', 'name_destination': 'TextEdit', 'route_id_2': 'TextEdit', });
lyr_Airportsdata_3.set('fieldImages', {'fid': 'TextEdit', 'destination_airport': 'TextEdit', 'routes_count': 'TextEdit', 'Australia_field_1': 'Range', 'Australia_field_2': 'TextEdit', 'Australia_field_3': 'TextEdit', 'Australia_field_4': 'TextEdit', 'Australia_field_6': 'TextEdit', 'Australia_field_7': 'TextEdit', 'Australia_field_8': 'TextEdit', 'Australia_field_9': 'Range', 'Australia_field_10': 'TextEdit', 'Australia_field_11': 'TextEdit', 'Australia_field_12': 'TextEdit', 'Australia_field_13': 'TextEdit', 'Australia_field_14': 'TextEdit', });
lyr_Maailmankartta_1.set('fieldLabels', {'fid': 'no label', 'iso_a2': 'no label', 'NAME': 'no label', 'FIPS_10_': 'no label', 'ISO_A3': 'no label', 'WB_A2': 'no label', 'WB_A3': 'no label', });
lyr_Hubviivat_2.set('fieldLabels', {'fid': 'no label', 'source_airport': 'no label', 'name_source': 'no label', 'route_id': 'no label', 'fid_2': 'no label', 'destination_airport': 'no label', 'name_destination': 'no label', 'route_id_2': 'no label', });
lyr_Airportsdata_3.set('fieldLabels', {'fid': 'hidden field', 'destination_airport': 'inline label - always visible', 'routes_count': 'inline label - always visible', 'Australia_field_1': 'hidden field', 'Australia_field_2': 'inline label - always visible', 'Australia_field_3': 'hidden field', 'Australia_field_4': 'hidden field', 'Australia_field_6': 'hidden field', 'Australia_field_7': 'hidden field', 'Australia_field_8': 'hidden field', 'Australia_field_9': 'hidden field', 'Australia_field_10': 'hidden field', 'Australia_field_11': 'hidden field', 'Australia_field_12': 'hidden field', 'Australia_field_13': 'hidden field', 'Australia_field_14': 'hidden field', });
lyr_Airportsdata_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});