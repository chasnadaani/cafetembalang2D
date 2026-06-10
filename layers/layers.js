var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_CafeTembalang_1 = new ol.format.GeoJSON();
var features_CafeTembalang_1 = format_CafeTembalang_1.readFeatures(json_CafeTembalang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CafeTembalang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CafeTembalang_1.addFeatures(features_CafeTembalang_1);
var lyr_CafeTembalang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CafeTembalang_1, 
                style: style_CafeTembalang_1,
                popuplayertitle: 'Cafe Tembalang',
                interactive: true,
                title: '<img src="styles/legend/CafeTembalang_1.png" /> Cafe Tembalang'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_CafeTembalang_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_CafeTembalang_1];
lyr_CafeTembalang_1.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Alamat': 'Alamat', 'Jam Kerja': 'Jam Kerja', 'Harga': 'Harga', 'CP': 'CP', });
lyr_CafeTembalang_1.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'Alamat': 'TextEdit', 'Jam Kerja': 'TextEdit', 'Harga': 'TextEdit', 'CP': 'TextEdit', });
lyr_CafeTembalang_1.set('fieldLabels', {'id': 'hidden field', 'Nama': 'inline label - visible with data', 'Alamat': 'header label - visible with data', 'Jam Kerja': 'header label - visible with data', 'Harga': 'header label - visible with data', 'CP': 'header label - visible with data', });
lyr_CafeTembalang_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});