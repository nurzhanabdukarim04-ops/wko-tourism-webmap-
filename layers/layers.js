var wms_layers = [];


var lyr_OpenFreeMap_0 = new ol.layer.Group({
    title: 'OpenFreeMap',
    type: '',
    combine: true,
});
olms.apply(lyr_OpenFreeMap_0, 'https://tiles.openfreemap.org/styles/liberty');

var format_districts_suitability_stats_1 = new ol.format.GeoJSON();
var features_districts_suitability_stats_1 = format_districts_suitability_stats_1.readFeatures(json_districts_suitability_stats_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_districts_suitability_stats_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_districts_suitability_stats_1.addFeatures(features_districts_suitability_stats_1);
var lyr_districts_suitability_stats_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_districts_suitability_stats_1, 
                style: style_districts_suitability_stats_1,
                popuplayertitle: ' districts_suitability_stats',
                interactive: true,
    title: ' districts_suitability_stats<br />\
    <img src="styles/legend/districts_suitability_stats_1_0.png" /> Высокая<br />\
    <img src="styles/legend/districts_suitability_stats_1_1.png" /> Низкая<br />\
    <img src="styles/legend/districts_suitability_stats_1_2.png" /> Средняя<br />' });
var format_tourism_wko_utm39_2 = new ol.format.GeoJSON();
var features_tourism_wko_utm39_2 = format_tourism_wko_utm39_2.readFeatures(json_tourism_wko_utm39_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tourism_wko_utm39_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tourism_wko_utm39_2.addFeatures(features_tourism_wko_utm39_2);
var lyr_tourism_wko_utm39_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tourism_wko_utm39_2, 
                style: style_tourism_wko_utm39_2,
                popuplayertitle: 'tourism_wko_utm39',
                interactive: true,
                title: '<img src="styles/legend/tourism_wko_utm39_2.png" /> tourism_wko_utm39'
            });

lyr_OpenFreeMap_0.setVisible(true);lyr_districts_suitability_stats_1.setVisible(true);lyr_tourism_wko_utm39_2.setVisible(true);
var layersList = [lyr_OpenFreeMap_0,lyr_districts_suitability_stats_1,lyr_tourism_wko_utm39_2];
lyr_districts_suitability_stats_1.set('fieldAliases', {'fid': 'fid', 'KATO': 'KATO', 'ADM0_EN': 'ADM0_EN', 'ADM0_KK': 'ADM0_KK', 'ADM0_RU': 'ADM0_RU', 'ADM0_PCODE': 'ADM0_PCODE', 'ADM1_EN': 'ADM1_EN', 'ADM1_KK': 'ADM1_KK', 'ADM1_RU': 'ADM1_RU', 'ADM1_PCODE': 'ADM1_PCODE', 'ADM2_EN': 'ADM2_EN', 'ADM2_KK': 'ADM2_KK', 'ADM2_RU': 'Район', 'ADM2_PCODE': 'ADM2_PCODE', 'suit_count': 'suit_count', 'suit_mean': 'Средняя оценка', 'suit_median': 'suit_median', 'suit_stdev': 'suit_stdev', 'suit_min': 'suit_min', 'suit_max': 'suit_max', 'suit_cat': 'Уровень пригодности', 'suit_rank': 'Место в рейтинге', 'NUMPOINTS': 'Количество объектов', 'dens_1000': 'Плотность объектов', });
lyr_tourism_wko_utm39_2.set('fieldAliases', {'fid': 'fid', 'osm_type': 'osm_type', 'osm_id': 'osm_id', 'tourism': 'tourism', 'name': 'name', 'name_kk': 'name_kk', 'name_ru': 'name_ru', 'website': 'website', 'representation': 'representation', });
lyr_districts_suitability_stats_1.set('fieldImages', {'fid': 'TextEdit', 'KATO': 'TextEdit', 'ADM0_EN': 'TextEdit', 'ADM0_KK': 'TextEdit', 'ADM0_RU': 'TextEdit', 'ADM0_PCODE': 'TextEdit', 'ADM1_EN': 'TextEdit', 'ADM1_KK': 'TextEdit', 'ADM1_RU': 'TextEdit', 'ADM1_PCODE': 'TextEdit', 'ADM2_EN': 'TextEdit', 'ADM2_KK': 'TextEdit', 'ADM2_RU': 'TextEdit', 'ADM2_PCODE': 'TextEdit', 'suit_count': 'TextEdit', 'suit_mean': 'TextEdit', 'suit_median': 'TextEdit', 'suit_stdev': 'TextEdit', 'suit_min': 'TextEdit', 'suit_max': 'TextEdit', 'suit_cat': 'TextEdit', 'suit_rank': 'Range', 'NUMPOINTS': 'Range', 'dens_1000': 'TextEdit', });
lyr_tourism_wko_utm39_2.set('fieldImages', {'fid': 'TextEdit', 'osm_type': 'TextEdit', 'osm_id': 'TextEdit', 'tourism': 'TextEdit', 'name': 'TextEdit', 'name_kk': 'TextEdit', 'name_ru': 'TextEdit', 'website': 'TextEdit', 'representation': 'TextEdit', });
lyr_districts_suitability_stats_1.set('fieldLabels', {'fid': 'hidden field', 'KATO': 'hidden field', 'ADM0_EN': 'hidden field', 'ADM0_KK': 'hidden field', 'ADM0_RU': 'hidden field', 'ADM0_PCODE': 'hidden field', 'ADM1_EN': 'hidden field', 'ADM1_KK': 'hidden field', 'ADM1_RU': 'hidden field', 'ADM1_PCODE': 'hidden field', 'ADM2_EN': 'header label - always visible', 'ADM2_KK': 'hidden field', 'ADM2_RU': 'hidden field', 'ADM2_PCODE': 'hidden field', 'suit_count': 'hidden field', 'suit_mean': 'inline label - visible with data', 'suit_median': 'hidden field', 'suit_stdev': 'hidden field', 'suit_min': 'hidden field', 'suit_max': 'hidden field', 'suit_cat': 'inline label - visible with data', 'suit_rank': 'inline label - visible with data', 'NUMPOINTS': 'inline label - visible with data', 'dens_1000': 'inline label - visible with data', });
lyr_tourism_wko_utm39_2.set('fieldLabels', {'fid': 'hidden field', 'osm_type': 'hidden field', 'osm_id': 'hidden field', 'tourism': 'inline label - visible with data', 'name': 'hidden field', 'name_kk': 'hidden field', 'name_ru': 'inline label - visible with data', 'website': 'inline label - visible with data', 'representation': 'hidden field', });
lyr_tourism_wko_utm39_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});