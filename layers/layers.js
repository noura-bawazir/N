var wms_layers = [];


        var lyr_LightGray_0 = new ol.layer.Tile({
            'title': 'Light Gray',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_historicalplacesinmakkah_1 = new ol.format.GeoJSON();
var features_historicalplacesinmakkah_1 = format_historicalplacesinmakkah_1.readFeatures(json_historicalplacesinmakkah_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_historicalplacesinmakkah_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_historicalplacesinmakkah_1.addFeatures(features_historicalplacesinmakkah_1);
var lyr_historicalplacesinmakkah_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_historicalplacesinmakkah_1, 
                style: style_historicalplacesinmakkah_1,
                popuplayertitle: 'historical places in makkah',
                interactive: true,
    title: 'historical places in makkah<br />\
    <img src="styles/legend/historicalplacesinmakkah_1_0.png" /> المقامات<br />\
    <img src="styles/legend/historicalplacesinmakkah_1_1.png" /> تكية<br />\
    <img src="styles/legend/historicalplacesinmakkah_1_2.png" /> جبل<br />\
    <img src="styles/legend/historicalplacesinmakkah_1_3.png" /> دار<br />\
    <img src="styles/legend/historicalplacesinmakkah_1_4.png" /> قصر<br />\
    <img src="styles/legend/historicalplacesinmakkah_1_5.png" /> قلعة<br />\
    <img src="styles/legend/historicalplacesinmakkah_1_6.png" /> مسجد<br />\
    <img src="styles/legend/historicalplacesinmakkah_1_7.png" /> معالم المسجد الحرام<br />\
    <img src="styles/legend/historicalplacesinmakkah_1_8.png" /> <br />' });

lyr_LightGray_0.setVisible(true);lyr_historicalplacesinmakkah_1.setVisible(true);
var layersList = [lyr_LightGray_0,lyr_historicalplacesinmakkah_1];
lyr_historicalplacesinmakkah_1.set('fieldAliases', {'id': 'id', 'النوع': 'النوع', 'الاسم': 'الاسم', 'موقعه': 'موقعه', 'حالتة': 'حالتة', 'Y': 'Y', 'X': 'X', });
lyr_historicalplacesinmakkah_1.set('fieldImages', {'id': 'TextEdit', 'النوع': 'TextEdit', 'الاسم': 'TextEdit', 'موقعه': 'TextEdit', 'حالتة': 'TextEdit', 'Y': 'TextEdit', 'X': 'TextEdit', });
lyr_historicalplacesinmakkah_1.set('fieldLabels', {'id': 'hidden field', 'النوع': 'no label', 'الاسم': 'no label', 'موقعه': 'no label', 'حالتة': 'no label', 'Y': 'hidden field', 'X': 'hidden field', });
lyr_historicalplacesinmakkah_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});