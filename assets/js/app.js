/* ===== LÓGICA PRINCIPAL DE LA APP ===== */
let EQ=[{"modelo":"Xiaomi Redmi 9","marca":"Xiaomi","gama":"Mid","contado":309.6,"csi":344.0,"cuota1":49.92,"cuota2_12":48,"total":577.92},{"modelo":"Xiaomi Redmi 9A","marca":"Xiaomi","gama":"Entry Smart","contado":179.1,"csi":199.0,"cuota1":26.32,"cuota2_12":28,"total":334.32},{"modelo":"Xiaomi Redmi A1 32GB","marca":"Xiaomi","gama":"Entry Smart","contado":209.7,"csi":233.0,"cuota1":28.44,"cuota2_12":33,"total":391.44},{"modelo":"Samsung Galaxy A04e 32GB","marca":"Samsung","gama":"Entry Smart","contado":259.2,"csi":288.0,"cuota1":43.84,"cuota2_12":40,"total":483.84},{"modelo":"ZTE Blade A5 2020 32GB","marca":"ZTE","gama":"Entry Smart","contado":339.3,"csi":377.0,"cuota1":50.36,"cuota2_12":53,"total":633.36},{"modelo":"Samsung Galaxy A52","marca":"Samsung","gama":"High","contado":749.7,"csi":833.0,"cuota1":112.44,"cuota2_12":117,"total":1399.44},{"modelo":"Motorola Moto E7i Power","marca":"Motorola","gama":"Entry Smart","contado":189.0,"csi":210.0,"cuota1":33.8,"cuota2_12":29,"total":352.8},{"modelo":"Xiaomi Redmi Note 10","marca":"Xiaomi","gama":"Mid","contado":829.8,"csi":922.0,"cuota1":129.96,"cuota2_12":129,"total":1548.96},{"modelo":"Xiaomi Redmi Note 10 5G","marca":"Xiaomi","gama":"Mid","contado":409.5,"csi":455.0,"cuota1":60.4,"cuota2_12":64,"total":764.4},{"modelo":"Xiaomi Redmi Note 10 Pro","marca":"Xiaomi","gama":"High","contado":899.1,"csi":999.0,"cuota1":138.32,"cuota2_12":140,"total":1678.32},{"modelo":"Samsung Galaxy S20 FE","marca":"Samsung","gama":"Premium","contado":1179.0,"csi":1310.0,"cuota1":187.8,"cuota2_12":183,"total":2200.8},{"modelo":"Samsung Galaxy S21 FE 5G","marca":"Samsung","gama":"Premium","contado":1499.4,"csi":1666.0,"cuota1":235.88,"cuota2_12":233,"total":2798.88},{"modelo":"Motorola Moto G20","marca":"Motorola","gama":"Mid","contado":249.3,"csi":277.0,"cuota1":36.36,"cuota2_12":39,"total":465.36},{"modelo":"Xiaomi Redmi 9C","marca":"Xiaomi","gama":"Mid","contado":249.3,"csi":277.0,"cuota1":36.36,"cuota2_12":39,"total":465.36},{"modelo":"Xiaomi Redmi Note 10S","marca":"Xiaomi","gama":"Mid","contado":599.4,"csi":666.0,"cuota1":95.88,"cuota2_12":93,"total":1118.88},{"modelo":"ZTE Blade A51","marca":"ZTE","gama":"Entry Smart","contado":189.0,"csi":210.0,"cuota1":33.8,"cuota2_12":29,"total":352.8},{"modelo":"Zte Blade V30 Vita","marca":"ZTE","gama":"Mid","contado":259.2,"csi":288.0,"cuota1":43.84,"cuota2_12":40,"total":483.84},{"modelo":"Zte Blade V30","marca":"ZTE","gama":"Mid","contado":439.2,"csi":488.0,"cuota1":71.84,"cuota2_12":68,"total":819.84},{"modelo":"Samsung Galaxy A22 64GB","marca":"Samsung","gama":"Mid","contado":469.8,"csi":522.0,"cuota1":73.96,"cuota2_12":73,"total":876.96},{"modelo":"Samsung Galaxy A22","marca":"Samsung","gama":"Mid","contado":799.2,"csi":888.0,"cuota1":127.84,"cuota2_12":124,"total":1491.84},{"modelo":"Samsung Galaxy A12 2021","marca":"Samsung","gama":"Mid","contado":309.6,"csi":344.0,"cuota1":49.92,"cuota2_12":48,"total":577.92},{"modelo":"Motorola Moto G50 5G","marca":"Motorola","gama":"High","contado":249.3,"csi":277.0,"cuota1":36.36,"cuota2_12":39,"total":465.36},{"modelo":"Samsung Galaxy Z Flip 3","marca":"Samsung","gama":"Premium","contado":1699.2,"csi":1888.0,"cuota1":267.84,"cuota2_12":264,"total":3171.84},{"modelo":"Motorola Moto Edge 20 Lite","marca":"Motorola","gama":"High","contado":959.4,"csi":1066.0,"cuota1":151.88,"cuota2_12":149,"total":1790.88},{"modelo":"Samsung Galaxy A52s","marca":"Samsung","gama":"High","contado":999.0,"csi":1110.0,"cuota1":159.8,"cuota2_12":155,"total":1864.8},{"modelo":"Oppo A54","marca":"Oppo","gama":"High","contado":409.5,"csi":455.0,"cuota1":60.4,"cuota2_12":64,"total":764.4},{"modelo":"Huawei Nova 8i","marca":"Huawei","gama":"High","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"Vivo V21 5G","marca":"Vivo","gama":"High","contado":1899.0,"csi":2110.0,"cuota1":299.8,"cuota2_12":295,"total":3544.8},{"modelo":"Samsung Galaxy A22 5G","marca":"Samsung","gama":"Mid","contado":739.8,"csi":822.0,"cuota1":115.96,"cuota2_12":115,"total":1380.96},{"modelo":"Xiaomi 11 Lite Ne 5G 128GB","marca":"Xiaomi","gama":"High","contado":879.3,"csi":977.0,"cuota1":134.36,"cuota2_12":137,"total":1641.36},{"modelo":"Xiaomi 11T 5G","marca":"Xiaomi","gama":"Premium","contado":799.2,"csi":888.0,"cuota1":127.84,"cuota2_12":124,"total":1491.84},{"modelo":"Oppo A16","marca":"Oppo","gama":"Mid","contado":339.3,"csi":377.0,"cuota1":50.36,"cuota2_12":53,"total":633.36},{"modelo":"Apple Iphone 13 Mini 256GB","marca":"Apple","gama":"Premium","contado":2999.7,"csi":3333.0,"cuota1":462.44,"cuota2_12":467,"total":5599.44},{"modelo":"Motorola Moto E20","marca":"Motorola","gama":"Entry Smart","contado":149.4,"csi":166.0,"cuota1":25.88,"cuota2_12":23,"total":278.88},{"modelo":"Honor X9","marca":"Honor","gama":"High","contado":669.6,"csi":744.0,"cuota1":105.92,"cuota2_12":104,"total":1249.92},{"modelo":"Apple Iphone 13 Pro 512GB","marca":"Apple","gama":"Premium","contado":3999.6,"csi":4444.0,"cuota1":623.92,"cuota2_12":622,"total":7465.92},{"modelo":"Samsung Galaxy A03 Core","marca":"Samsung","gama":"Entry Smart","contado":89.1,"csi":99.0,"cuota1":12.32,"cuota2_12":14,"total":166.32},{"modelo":"ZTE Blade A31 Plus 32GB","marca":"ZTE","gama":"Low","contado":159.3,"csi":177.0,"cuota1":22.36,"cuota2_12":25,"total":297.36},{"modelo":"Xiaomi Redmi Note 11 128GB 4G","marca":"Xiaomi","gama":"Mid","contado":399.6,"csi":444.0,"cuota1":63.92,"cuota2_12":62,"total":745.92},{"modelo":"Samsung Galaxy S22","marca":"Samsung","gama":"Premium","contado":1599.3,"csi":1777.0,"cuota1":246.36,"cuota2_12":249,"total":2985.36},{"modelo":"Samsung Galaxy S22 Plus","marca":"Samsung","gama":"Premium","contado":1699.2,"csi":1888.0,"cuota1":267.84,"cuota2_12":264,"total":3171.84},{"modelo":"Samsung Galaxy A53","marca":"Samsung","gama":"High","contado":699.3,"csi":777.0,"cuota1":106.36,"cuota2_12":109,"total":1305.36},{"modelo":"Samsung Galaxy A13","marca":"Samsung","gama":"Mid","contado":459.0,"csi":510.0,"cuota1":75.8,"cuota2_12":71,"total":856.8},{"modelo":"Samsung Galaxy A03","marca":"Samsung","gama":"Entry Smart","contado":219.6,"csi":244.0,"cuota1":35.92,"cuota2_12":34,"total":409.92},{"modelo":"Motorola Moto G51 5G","marca":"Motorola","gama":"High","contado":449.1,"csi":499.0,"cuota1":68.32,"cuota2_12":70,"total":838.32},{"modelo":"Motorola Moto G31","marca":"Motorola","gama":"Mid","contado":189.0,"csi":210.0,"cuota1":33.8,"cuota2_12":29,"total":352.8},{"modelo":"ZTE Blade A51 Lite 32GB","marca":"ZTE","gama":"Low","contado":199.8,"csi":222.0,"cuota1":31.96,"cuota2_12":31,"total":372.96},{"modelo":"Xiaomi Redmi Note 11S 128GB 4G","marca":"Xiaomi","gama":"High","contado":489.6,"csi":544.0,"cuota1":77.92,"cuota2_12":76,"total":913.92},{"modelo":"Xiaomi Redmi Note 11 Pro 4G","marca":"Xiaomi","gama":"High","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"Honor X7","marca":"Honor","gama":"Mid","contado":329.4,"csi":366.0,"cuota1":53.88,"cuota2_12":51,"total":614.88},{"modelo":"Xiaomi Redmi 10A","marca":"Xiaomi","gama":"Mid","contado":309.6,"csi":344.0,"cuota1":49.92,"cuota2_12":48,"total":577.92},{"modelo":"Apple iPhone SE 2022 64GB","marca":"Apple","gama":"Premium","contado":1279.8,"csi":1422.0,"cuota1":199.96,"cuota2_12":199,"total":2388.96},{"modelo":"Motorola Moto G22","marca":"Motorola","gama":"Mid","contado":249.3,"csi":277.0,"cuota1":36.36,"cuota2_12":39,"total":465.36},{"modelo":"Oppo A57 128GB","marca":"Oppo","gama":"Mid","contado":469.8,"csi":522.0,"cuota1":73.96,"cuota2_12":73,"total":876.96},{"modelo":"Samsung Galaxy A04 64GB","marca":"Samsung","gama":"Mid","contado":229.5,"csi":255.0,"cuota1":32.4,"cuota2_12":36,"total":428.4},{"modelo":"Honor X6","marca":"Honor","gama":"Mid","contado":299.7,"csi":333.0,"cuota1":42.44,"cuota2_12":47,"total":559.44},{"modelo":"Honor X8","marca":"Honor","gama":"Mid","contado":419.4,"csi":466.0,"cuota1":67.88,"cuota2_12":65,"total":782.88},{"modelo":"Oppo Reno 7","marca":"Oppo","gama":"High","contado":639.0,"csi":710.0,"cuota1":103.8,"cuota2_12":99,"total":1192.8},{"modelo":"Xiaomi Redmi 10C 3+64GB","marca":"Xiaomi","gama":"Mid","contado":249.3,"csi":277.0,"cuota1":36.36,"cuota2_12":39,"total":465.36},{"modelo":"Oppo A77","marca":"Oppo","gama":"Mid","contado":419.4,"csi":466.0,"cuota1":67.88,"cuota2_12":65,"total":782.88},{"modelo":"Honor 70 128GB","marca":"Honor","gama":"Premium","contado":969.3,"csi":1077.0,"cuota1":148.36,"cuota2_12":151,"total":1809.36},{"modelo":"Honor 70 256GB","marca":"Honor","gama":"Premium","contado":699.3,"csi":777.0,"cuota1":106.36,"cuota2_12":109,"total":1305.36},{"modelo":"Apple iPhone 14 256GB","marca":"Apple","gama":"Premium","contado":3499.2,"csi":3888.0,"cuota1":547.84,"cuota2_12":544,"total":6531.84},{"modelo":"Apple iPhone 14 512GB","marca":"Apple","gama":"Premium","contado":4689.0,"csi":5210.0,"cuota1":733.8,"cuota2_12":729,"total":8752.8},{"modelo":"Apple iPhone 14 Plus 512GB","marca":"Apple","gama":"Premium","contado":4379.4,"csi":4866.0,"cuota1":683.88,"cuota2_12":681,"total":8174.88},{"modelo":"Apple iPhone 14 Pro 128GB","marca":"Apple","gama":"Premium","contado":3299.4,"csi":3666.0,"cuota1":515.88,"cuota2_12":513,"total":6158.88},{"modelo":"Apple Iphone 14 Pro Max 256GB","marca":"Apple","gama":"Premium","contado":5189.4,"csi":5766.0,"cuota1":809.88,"cuota2_12":807,"total":9686.88},{"modelo":"Apple Iphone 14 Pro Max 512GB","marca":"Apple","gama":"Premium","contado":6979.5,"csi":7755.0,"cuota1":1082.4,"cuota2_12":1086,"total":13028.4},{"modelo":"Samsung Galaxy Z Flip 4 128GB","marca":"Samsung","gama":"Premium","contado":1499.4,"csi":1666.0,"cuota1":235.88,"cuota2_12":233,"total":2798.88},{"modelo":"Samsung Galaxy Z Flip 4 256GB","marca":"Samsung","gama":"Premium","contado":1869.3,"csi":2077.0,"cuota1":288.36,"cuota2_12":291,"total":3489.36},{"modelo":"Samsung Galaxy Z Fold 4 256GB","marca":"Samsung","gama":"Premium","contado":3599.1,"csi":3999.0,"cuota1":558.32,"cuota2_12":560,"total":6718.32},{"modelo":"Samsung Galaxy A23","marca":"Samsung","gama":"Mid","contado":649.8,"csi":722.0,"cuota1":101.96,"cuota2_12":101,"total":1212.96},{"modelo":"Samsung Galaxy S20 FE 5G","marca":"Samsung","gama":"Premium","contado":979.2,"csi":1088.0,"cuota1":155.84,"cuota2_12":152,"total":1827.84},{"modelo":"Xiaomi 12 256GB 5G","marca":"Xiaomi","gama":"Premium","contado":1799.1,"csi":1999.0,"cuota1":278.32,"cuota2_12":280,"total":3358.32},{"modelo":"Vivo Y55","marca":"Vivo","gama":"High","contado":909.0,"csi":1010.0,"cuota1":145.8,"cuota2_12":141,"total":1696.8},{"modelo":"Xiaomi Redmi 10C 64GB","marca":"Xiaomi","gama":"Mid","contado":299.7,"csi":333.0,"cuota1":42.44,"cuota2_12":47,"total":559.44},{"modelo":"Oppo Reno 6 lite","marca":"Oppo","gama":"High","contado":599.4,"csi":666.0,"cuota1":95.88,"cuota2_12":93,"total":1118.88},{"modelo":"Motorola Moto Edge 30 Fusion 5G","marca":"Motorola","gama":"Premium","contado":579.6,"csi":644.0,"cuota1":91.92,"cuota2_12":90,"total":1081.92},{"modelo":"Motorola Moto Edge 30 Neo 5G","marca":"Motorola","gama":"High","contado":569.7,"csi":633.0,"cuota1":84.44,"cuota2_12":89,"total":1063.44},{"modelo":"Oppo A17 64GB","marca":"Oppo","gama":"Mid","contado":399.6,"csi":444.0,"cuota1":63.92,"cuota2_12":62,"total":745.92},{"modelo":"Vivo Y22s 128GB","marca":"Vivo","gama":"Mid","contado":389.7,"csi":433.0,"cuota1":56.44,"cuota2_12":61,"total":727.44},{"modelo":"Motorola Moto E22i","marca":"Motorola","gama":"Entry Smart","contado":249.3,"csi":277.0,"cuota1":36.36,"cuota2_12":39,"total":465.36},{"modelo":"Honor X7A","marca":"Honor","gama":"Mid","contado":329.4,"csi":366.0,"cuota1":53.88,"cuota2_12":51,"total":614.88},{"modelo":"Samsung Galaxy S23 128GB","marca":"Samsung","gama":"Premium","contado":1999.8,"csi":2222.0,"cuota1":311.96,"cuota2_12":311,"total":3732.96},{"modelo":"Samsung Galaxy S23 256GB","marca":"Samsung","gama":"Premium","contado":2599.2,"csi":2888.0,"cuota1":407.84,"cuota2_12":404,"total":4851.84},{"modelo":"Samsung Galaxy S23 Plus 512GB","marca":"Samsung","gama":"Premium","contado":3339.0,"csi":3710.0,"cuota1":523.8,"cuota2_12":519,"total":6232.8},{"modelo":"Motorola Moto G53 5G","marca":"Motorola","gama":"Mid","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"Motorola Moto G23","marca":"Motorola","gama":"Mid","contado":409.5,"csi":455.0,"cuota1":60.4,"cuota2_12":64,"total":764.4},{"modelo":"Xiaomi Redmi Note 12","marca":"Xiaomi","gama":"Mid","contado":439.2,"csi":488.0,"cuota1":71.84,"cuota2_12":68,"total":819.84},{"modelo":"Xiaomi Redmi A2","marca":"Xiaomi","gama":"Entry Smart","contado":259.2,"csi":288.0,"cuota1":43.84,"cuota2_12":40,"total":483.84},{"modelo":"Xiaomi Redmi 12C","marca":"Xiaomi","gama":"Mid","contado":279.0,"csi":310.0,"cuota1":47.8,"cuota2_12":43,"total":520.8},{"modelo":"Xiaomi Redmi Note 12s","marca":"Xiaomi","gama":"Mid","contado":549.0,"csi":610.0,"cuota1":89.8,"cuota2_12":85,"total":1024.8},{"modelo":"Samsung Galaxy A54 5G","marca":"Samsung","gama":"High","contado":739.8,"csi":822.0,"cuota1":115.96,"cuota2_12":115,"total":1380.96},{"modelo":"Zte Blade V40 Design","marca":"ZTE","gama":"Mid","contado":329.4,"csi":366.0,"cuota1":53.88,"cuota2_12":51,"total":614.88},{"modelo":"Samsung Galaxy Z Flip 5 256GB 5G","marca":"Samsung","gama":"Premium","contado":2999.7,"csi":3333.0,"cuota1":462.44,"cuota2_12":467,"total":5599.44},{"modelo":"Samsung Galaxy Z Flip 5 512GB 5G","marca":"Samsung","gama":"Premium","contado":3299.4,"csi":3666.0,"cuota1":515.88,"cuota2_12":513,"total":6158.88},{"modelo":"Samsung Galaxy Z Fold 5 512GB 5G","marca":"Samsung","gama":"Premium","contado":3789.0,"csi":4210.0,"cuota1":593.8,"cuota2_12":589,"total":7072.8},{"modelo":"Xiaomi Redmi 12C 128GB","marca":"Xiaomi","gama":"Mid","contado":289.8,"csi":322.0,"cuota1":45.96,"cuota2_12":45,"total":540.96},{"modelo":"Motorola Moto G14","marca":"Motorola","gama":"Mid","contado":299.7,"csi":333.0,"cuota1":42.44,"cuota2_12":47,"total":559.44},{"modelo":"Xiaomi Redmi A2 64GB","marca":"Xiaomi","gama":"Entry Smart","contado":299.7,"csi":333.0,"cuota1":42.44,"cuota2_12":47,"total":559.44},{"modelo":"Xiaomi 13T 256GB 5G","marca":"Xiaomi","gama":"Premium","contado":1439.1,"csi":1599.0,"cuota1":222.32,"cuota2_12":224,"total":2686.32},{"modelo":"Apple Iphone 15 Plus 256GB 5G","marca":"Apple","gama":"Premium","contado":4299.3,"csi":4777.0,"cuota1":666.36,"cuota2_12":669,"total":8025.36},{"modelo":"Apple Iphone 15 Pro Max 512GB 5G","marca":"Apple","gama":"Premium","contado":6379.2,"csi":7088.0,"cuota1":995.84,"cuota2_12":992,"total":11907.84},{"modelo":"Motorola Moto Edge 40 Neo 256GB 5G","marca":"Motorola","gama":"High","contado":569.7,"csi":633.0,"cuota1":84.44,"cuota2_12":89,"total":1063.44},{"modelo":"Samsung Galaxy A06 64GB 4G","marca":"Samsung","gama":"Entry Smart","contado":299.7,"csi":333.0,"cuota1":42.44,"cuota2_12":47,"total":559.44},{"modelo":"PK OPPO RENO12F HP 256GB ROJO","marca":"Oppo","gama":"High","contado":1799.1,"csi":1999.0,"cuota1":278.32,"cuota2_12":280,"total":3358.32},{"modelo":"Motorola Razr 40 Ultra 5G","marca":"Motorola","gama":"Premium","contado":1999.8,"csi":2222.0,"cuota1":311.96,"cuota2_12":311,"total":3732.96},{"modelo":"Samsung Galaxy A33","marca":"Samsung","gama":"High","contado":479.7,"csi":533.0,"cuota1":70.44,"cuota2_12":75,"total":895.44},{"modelo":"Samsung Galaxy A34 5G","marca":"Samsung","gama":"High","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"Apple iPhone 12 64GB","marca":"Apple","gama":"Premium","contado":1299.6,"csi":1444.0,"cuota1":203.92,"cuota2_12":202,"total":2425.92},{"modelo":"Samsung Galaxy S23 Plus 256GB","marca":"Samsung","gama":"Premium","contado":2379.6,"csi":2644.0,"cuota1":371.92,"cuota2_12":370,"total":4441.92},{"modelo":"Honor Magic 5 Lite 5G","marca":"Honor","gama":"High","contado":559.8,"csi":622.0,"cuota1":87.96,"cuota2_12":87,"total":1044.96},{"modelo":"Honor Magic 5 Lite 5G 256GB","marca":"Honor","gama":"High","contado":579.6,"csi":644.0,"cuota1":91.92,"cuota2_12":90,"total":1081.92},{"modelo":"Vivo V25e","marca":"Vivo","gama":"High","contado":879.3,"csi":977.0,"cuota1":134.36,"cuota2_12":137,"total":1641.36},{"modelo":"Oppo A78 256GB","marca":"Oppo","gama":"Mid","contado":489.6,"csi":544.0,"cuota1":77.92,"cuota2_12":76,"total":913.92},{"modelo":"Honor 90 Lite 5G","marca":"Honor","gama":"High","contado":519.3,"csi":577.0,"cuota1":78.36,"cuota2_12":81,"total":969.36},{"modelo":"Apple Iphone 15 Pro 256GB 5G","marca":"Apple","gama":"Premium","contado":4319.1,"csi":4799.0,"cuota1":670.32,"cuota2_12":672,"total":8062.32},{"modelo":"Apple Iphone 16 Pro Max 512GB 5G","marca":"Apple","gama":"Premium","contado":6619.5,"csi":7355.0,"cuota1":1026.4,"cuota2_12":1030,"total":12356.4},{"modelo":"Apple iPhone 12 64GB SN","marca":"Apple","gama":"Premium","contado":809.1,"csi":899.0,"cuota1":124.32,"cuota2_12":126,"total":1510.32},{"modelo":"Apple Iphone 13 128GB SN","marca":"Apple","gama":"Premium","contado":1209.6,"csi":1344.0,"cuota1":189.92,"cuota2_12":188,"total":2257.92},{"modelo":"Apple Iphone 13 Mini 128GB SN","marca":"Apple","gama":"Premium","contado":1019.7,"csi":1133.0,"cuota1":154.44,"cuota2_12":159,"total":1903.44},{"modelo":"Apple Iphone 13 Pro 256GB SN","marca":"Apple","gama":"Premium","contado":1729.8,"csi":1922.0,"cuota1":269.96,"cuota2_12":269,"total":3228.96},{"modelo":"Apple Iphone 13 Pro Max 128GB SN","marca":"Apple","gama":"Premium","contado":1849.5,"csi":2055.0,"cuota1":284.4,"cuota2_12":288,"total":3452.4},{"modelo":"Apple Iphone 13 Pro Max 256GB SN","marca":"Apple","gama":"Premium","contado":2019.6,"csi":2244.0,"cuota1":315.92,"cuota2_12":314,"total":3769.92},{"modelo":"Apple Iphone 14 128GB SN","marca":"Apple","gama":"Premium","contado":1499.4,"csi":1666.0,"cuota1":235.88,"cuota2_12":233,"total":2798.88},{"modelo":"Apple Iphone 14 Plus 128GB SN","marca":"Apple","gama":"Premium","contado":1789.2,"csi":1988.0,"cuota1":281.84,"cuota2_12":278,"total":3339.84},{"modelo":"Apple Iphone 14 Plus 256GB SN","marca":"Apple","gama":"Premium","contado":1669.5,"csi":1855.0,"cuota1":256.4,"cuota2_12":260,"total":3116.4},{"modelo":"Apple Iphone 14 Pro 128GB SN","marca":"Apple","gama":"Premium","contado":1959.3,"csi":2177.0,"cuota1":302.36,"cuota2_12":305,"total":3657.36},{"modelo":"Apple Iphone 14 Pro 256GB SN","marca":"Apple","gama":"Premium","contado":2129.4,"csi":2366.0,"cuota1":333.88,"cuota2_12":331,"total":3974.88},{"modelo":"Apple Iphone 14 Pro Max 128GB SN","marca":"Apple","gama":"Premium","contado":2299.5,"csi":2555.0,"cuota1":354.4,"cuota2_12":358,"total":4292.4},{"modelo":"Apple Iphone 14 Pro Max 256GB SN","marca":"Apple","gama":"Premium","contado":2479.5,"csi":2755.0,"cuota1":382.4,"cuota2_12":386,"total":4628.4},{"modelo":"Samsung Galaxy S20 FE 5G SN","marca":"Samsung","gama":"Premium","contado":459.0,"csi":510.0,"cuota1":75.8,"cuota2_12":71,"total":856.8},{"modelo":"Samsung Galaxy S23 Plus 256GB SN","marca":"Samsung","gama":"Premium","contado":1849.5,"csi":2055.0,"cuota1":284.4,"cuota2_12":288,"total":3452.4},{"modelo":"Oppo Reno 10 256GB 5G","marca":"Oppo","gama":"Premium","contado":599.4,"csi":666.0,"cuota1":95.88,"cuota2_12":93,"total":1118.88},{"modelo":"Oppo A58 256GB","marca":"Oppo","gama":"Mid","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"Xiaomi Redmi 13C 256GB 5G","marca":"Xiaomi","gama":"Mid","contado":549.0,"csi":610.0,"cuota1":89.8,"cuota2_12":85,"total":1024.8},{"modelo":"Vivo V30 SE 5G","marca":"Vivo","gama":"High","contado":699.3,"csi":777.0,"cuota1":106.36,"cuota2_12":109,"total":1305.36},{"modelo":"Samsung Galaxy S23 Ultra 512GB","marca":"Samsung","gama":"Premium","contado":4229.1,"csi":4699.0,"cuota1":656.32,"cuota2_12":658,"total":7894.32},{"modelo":"Apple Iphone SE 2022 128GB SN","marca":"Apple","gama":"Premium","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"Apple Iphone SE 2022 64GB SN","marca":"Apple","gama":"Premium","contado":399.6,"csi":444.0,"cuota1":63.92,"cuota2_12":62,"total":745.92},{"modelo":"Apple iPhone 11 64GB","marca":"Apple","gama":"High","contado":889.2,"csi":988.0,"cuota1":141.84,"cuota2_12":138,"total":1659.84},{"modelo":"PCK APLIPH11BK64GB INC AIRPOD","marca":"Apple","gama":"High","contado":1392.3,"csi":1547.0,"cuota1":211.96,"cuota2_12":217,"total":2598.96},{"modelo":"Samsung Galaxy S23 Ultra 256GB","marca":"Samsung","gama":"Premium","contado":2229.3,"csi":2477.0,"cuota1":344.36,"cuota2_12":347,"total":4161.36},{"modelo":"Zte Blade A53 Plus","marca":"ZTE","gama":"Entry Smart","contado":179.1,"csi":199.0,"cuota1":26.32,"cuota2_12":28,"total":334.32},{"modelo":"Samsung Galaxy A14 5G","marca":"Samsung","gama":"Mid","contado":329.4,"csi":366.0,"cuota1":53.88,"cuota2_12":51,"total":614.88},{"modelo":"Motorola Moto Edge 40 5G","marca":"Motorola","gama":"High","contado":999.0,"csi":1110.0,"cuota1":159.8,"cuota2_12":155,"total":1864.8},{"modelo":"Motorola Moto G04","marca":"Motorola","gama":"Entry Smart","contado":299.7,"csi":333.0,"cuota1":42.44,"cuota2_12":47,"total":559.44},{"modelo":"Xiaomi Redmi 12 128GB 5G","marca":"Xiaomi","gama":"Mid","contado":379.8,"csi":422.0,"cuota1":59.96,"cuota2_12":59,"total":708.96},{"modelo":"Oppo Reno 7 256GB","marca":"Oppo","gama":"High","contado":709.2,"csi":788.0,"cuota1":113.84,"cuota2_12":110,"total":1323.84},{"modelo":"Samsung Galaxy A24","marca":"Samsung","gama":"Mid","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"ZTE Redmagic 8S Pro 5G","marca":"ZTE","gama":"Premium","contado":1299.6,"csi":1444.0,"cuota1":203.92,"cuota2_12":202,"total":2425.92},{"modelo":"Motorola Moto G84 256GB 5G","marca":"Motorola","gama":"Mid","contado":529.2,"csi":588.0,"cuota1":85.84,"cuota2_12":82,"total":987.84},{"modelo":"Samsung Galaxy A05 64GB","marca":"Samsung","gama":"Entry Smart","contado":259.2,"csi":288.0,"cuota1":43.84,"cuota2_12":40,"total":483.84},{"modelo":"Honor X6A Plus","marca":"Honor","gama":"Mid","contado":329.4,"csi":366.0,"cuota1":53.88,"cuota2_12":51,"total":614.88},{"modelo":"PK APLIPH13MDK INC CARG20WUSBC","marca":"Apple","gama":"Premium","contado":1409.4,"csi":1566.0,"cuota1":221.88,"cuota2_12":219,"total":2630.88},{"modelo":"PK AIPH16PRMXBK INC CAR20WUSBC","marca":"Apple","gama":"Premium","contado":3779.1,"csi":4199.0,"cuota1":586.32,"cuota2_12":588,"total":7054.32},{"modelo":"Zte Redmagic 9 Pro 5G","marca":"ZTE","gama":"Premium","contado":3249.0,"csi":3610.0,"cuota1":509.8,"cuota2_12":505,"total":6064.8},{"modelo":"PK APLIPH15BK INC CARG20WUSBC","marca":"Apple","gama":"Premium","contado":2169.0,"csi":2410.0,"cuota1":341.8,"cuota2_12":337,"total":4048.8},{"modelo":"Samsung Galaxy A15 128GB 5G","marca":"Samsung","gama":"Mid","contado":349.2,"csi":388.0,"cuota1":57.84,"cuota2_12":54,"total":651.84},{"modelo":"Samsung Galaxy Z Fold 4 512GB","marca":"Samsung","gama":"Premium","contado":3499.2,"csi":3888.0,"cuota1":547.84,"cuota2_12":544,"total":6531.84},{"modelo":"Samsung Galaxy Z Fold 5 256GB 5G","marca":"Samsung","gama":"Premium","contado":2999.7,"csi":3333.0,"cuota1":462.44,"cuota2_12":467,"total":5599.44},{"modelo":"Honor 90 5G","marca":"Honor","gama":"Premium","contado":959.4,"csi":1066.0,"cuota1":151.88,"cuota2_12":149,"total":1790.88},{"modelo":"PK HONOR905G ZFRL X3LJBLSPK","marca":"Honor","gama":"Premium","contado":1048.5,"csi":1165.0,"cuota1":164.2,"cuota2_12":163,"total":1957.2},{"modelo":"Honor X6A","marca":"Honor","gama":"Mid","contado":279.0,"csi":310.0,"cuota1":47.8,"cuota2_12":43,"total":520.8},{"modelo":"Motorola Moto G04s","marca":"Motorola","gama":"Entry Smart","contado":299.7,"csi":333.0,"cuota1":42.44,"cuota2_12":47,"total":559.44},{"modelo":"Samsung Galaxy S23 FE 5G","marca":"Samsung","gama":"Premium","contado":1279.8,"csi":1422.0,"cuota1":199.96,"cuota2_12":199,"total":2388.96},{"modelo":"Motorola Moto G54 256GB 5G","marca":"Motorola","gama":"Mid","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"Oppo Reno 11 5G","marca":"Oppo","gama":"Premium","contado":799.2,"csi":888.0,"cuota1":127.84,"cuota2_12":124,"total":1491.84},{"modelo":"Apple Iphone 11 64GB SN","marca":"Apple","gama":"Premium","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"Apple iPhone 12 128GB SN","marca":"Apple","gama":"Premium","contado":899.1,"csi":999.0,"cuota1":138.32,"cuota2_12":140,"total":1678.32},{"modelo":"Samsung Galaxy A53 5G SN","marca":"Samsung","gama":"High","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"Oppo Reno 12F 5G","marca":"Oppo","gama":"High","contado":1199.7,"csi":1333.0,"cuota1":182.44,"cuota2_12":187,"total":2239.44},{"modelo":"Apple Iphone 15 Plus 128GB 5G","marca":"Apple","gama":"Premium","contado":3029.4,"csi":3366.0,"cuota1":473.88,"cuota2_12":471,"total":5654.88},{"modelo":"Samsung Galaxy A55 5G","marca":"Samsung","gama":"High","contado":1019.7,"csi":1133.0,"cuota1":154.44,"cuota2_12":159,"total":1903.44},{"modelo":"Apple iPhone 11 128GB","marca":"Apple","gama":"Premium","contado":999.0,"csi":1110.0,"cuota1":159.8,"cuota2_12":155,"total":1864.8},{"modelo":"Apple Iphone 15 Pro Max 256GB 5G","marca":"Apple","gama":"Premium","contado":3099.6,"csi":3444.0,"cuota1":483.92,"cuota2_12":482,"total":5785.92},{"modelo":"Honor 200 Lite 256GB 5G","marca":"Honor","gama":"High","contado":639.0,"csi":710.0,"cuota1":103.8,"cuota2_12":99,"total":1192.8},{"modelo":"Honor X7B","marca":"Honor","gama":"Mid","contado":339.3,"csi":377.0,"cuota1":50.36,"cuota2_12":53,"total":633.36},{"modelo":"Honor X8B","marca":"Honor","gama":"Mid","contado":519.3,"csi":577.0,"cuota1":78.36,"cuota2_12":81,"total":969.36},{"modelo":"Oppo A38 128GB","marca":"Oppo","gama":"Mid","contado":269.1,"csi":299.0,"cuota1":40.32,"cuota2_12":42,"total":502.32},{"modelo":"Oppo Reno 11F 5G","marca":"Oppo","gama":"High","contado":599.4,"csi":666.0,"cuota1":95.88,"cuota2_12":93,"total":1118.88},{"modelo":"Samsung Galaxy A05s","marca":"Samsung","gama":"Mid","contado":229.5,"csi":255.0,"cuota1":32.4,"cuota2_12":36,"total":428.4},{"modelo":"Samsung Galaxy A15 256GB","marca":"Samsung","gama":"Mid","contado":339.3,"csi":377.0,"cuota1":50.36,"cuota2_12":53,"total":633.36},{"modelo":"Samsung Galaxy S24 Ultra 512GB 5G","marca":"Samsung","gama":"Premium","contado":2149.2,"csi":2388.0,"cuota1":337.84,"cuota2_12":334,"total":4011.84},{"modelo":"PK SGLXYS24ULT 512GB BK WATCH4","marca":"Samsung","gama":"Premium","contado":2248.2,"csi":2498.0,"cuota1":346.64,"cuota2_12":350,"total":4196.64},{"modelo":"Vivo Y28s 256GB 5G","marca":"Vivo","gama":"Mid","contado":569.7,"csi":633.0,"cuota1":84.44,"cuota2_12":89,"total":1063.44},{"modelo":"Xiaomi Redmi Note 13","marca":"Xiaomi","gama":"Mid","contado":349.2,"csi":388.0,"cuota1":57.84,"cuota2_12":54,"total":651.84},{"modelo":"Xiaomi Redmi Note 13 Pro","marca":"Xiaomi","gama":"High","contado":609.3,"csi":677.0,"cuota1":92.36,"cuota2_12":95,"total":1137.36},{"modelo":"Samsung Galaxy A06 128GB 4G","marca":"Samsung","gama":"Mid","contado":269.1,"csi":299.0,"cuota1":40.32,"cuota2_12":42,"total":502.32},{"modelo":"Samsung Galaxy A16 256GB 4G","marca":"Samsung","gama":"Mid","contado":589.5,"csi":655.0,"cuota1":88.4,"cuota2_12":92,"total":1100.4},{"modelo":"Samsung Galaxy S24 256GB 5G","marca":"Samsung","gama":"Premium","contado":2649.6,"csi":2944.0,"cuota1":413.92,"cuota2_12":412,"total":4945.92},{"modelo":"PK SGLXY S24 256GB BK WATCH4","marca":"Samsung","gama":"Premium","contado":2748.6,"csi":3054.0,"cuota1":422.72,"cuota2_12":428,"total":5130.72},{"modelo":"Samsung Galaxy S24 Plus 512GB 5G","marca":"Samsung","gama":"Premium","contado":2369.7,"csi":2633.0,"cuota1":364.44,"cuota2_12":369,"total":4423.44},{"modelo":"PK SGLXYS24PL 512GB BK WATCH4","marca":"Samsung","gama":"Premium","contado":2468.7,"csi":2743.0,"cuota1":384.24,"cuota2_12":384,"total":4608.24},{"modelo":"Xiaomi Redmi Note 13 Pro Plus 5G","marca":"Xiaomi","gama":"High","contado":819.0,"csi":910.0,"cuota1":131.8,"cuota2_12":127,"total":1528.8},{"modelo":"Honor X5B","marca":"Honor","gama":"Entry Smart","contado":239.4,"csi":266.0,"cuota1":39.88,"cuota2_12":37,"total":446.88},{"modelo":"Xiaomi 14 Ultra 5G","marca":"Xiaomi","gama":"Premium","contado":2999.7,"csi":3333.0,"cuota1":462.44,"cuota2_12":467,"total":5599.44},{"modelo":"Xiaomi Redmi 13C","marca":"Xiaomi","gama":"Entry Smart","contado":359.1,"csi":399.0,"cuota1":54.32,"cuota2_12":56,"total":670.32},{"modelo":"Zte Blade A35","marca":"ZTE","gama":"Low","contado":229.5,"csi":255.0,"cuota1":32.4,"cuota2_12":36,"total":428.4},{"modelo":"ZTE Blade A54","marca":"ZTE","gama":"Entry Smart","contado":279.0,"csi":310.0,"cuota1":47.8,"cuota2_12":43,"total":520.8},{"modelo":"ZTE Blade V40 Vita","marca":"ZTE","gama":"Mid","contado":379.8,"csi":422.0,"cuota1":59.96,"cuota2_12":59,"total":708.96},{"modelo":"ZTE Blade V50 Design","marca":"ZTE","gama":"Mid","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"ZTE Blade V50 Vita","marca":"ZTE","gama":"Mid","contado":409.5,"csi":455.0,"cuota1":60.4,"cuota2_12":64,"total":764.4},{"modelo":"Zte Nubia Focus 5G","marca":"ZTE","gama":"Mid","contado":679.5,"csi":755.0,"cuota1":102.4,"cuota2_12":106,"total":1268.4},{"modelo":"Zte Nubia Neo2 5G","marca":"ZTE","gama":"Mid","contado":799.2,"csi":888.0,"cuota1":127.84,"cuota2_12":124,"total":1491.84},{"modelo":"Oppo A79 5G","marca":"Oppo","gama":"Mid","contado":399.6,"csi":444.0,"cuota1":63.92,"cuota2_12":62,"total":745.92},{"modelo":"Apple iPhone 14 128GB","marca":"Apple","gama":"Premium","contado":2299.5,"csi":2555.0,"cuota1":354.4,"cuota2_12":358,"total":4292.4},{"modelo":"PK APLIPH14BL128GB APLCARG20WC","marca":"Apple","gama":"Premium","contado":2388.6,"csi":2654.0,"cuota1":366.72,"cuota2_12":372,"total":4458.72},{"modelo":"Apple iPhone 14 Plus 256GB","marca":"Apple","gama":"Premium","contado":2499.3,"csi":2777.0,"cuota1":386.36,"cuota2_12":389,"total":4665.36},{"modelo":"Apple iPhone 14 Pro 256GB","marca":"Apple","gama":"Premium","contado":2999.7,"csi":3333.0,"cuota1":462.44,"cuota2_12":467,"total":5599.44},{"modelo":"Apple Iphone 14 Pro Max 128GB","marca":"Apple","gama":"Premium","contado":3019.5,"csi":3355.0,"cuota1":466.4,"cuota2_12":470,"total":5636.4},{"modelo":"Apple Iphone 15 256GB 5G","marca":"Apple","gama":"Premium","contado":3009.6,"csi":3344.0,"cuota1":469.92,"cuota2_12":468,"total":5617.92},{"modelo":"Apple Iphone 15 Pro 128GB 5G","marca":"Apple","gama":"Premium","contado":3039.3,"csi":3377.0,"cuota1":470.36,"cuota2_12":473,"total":5673.36},{"modelo":"Apple Iphone 15 Pro 512GB 5G","marca":"Apple","gama":"Premium","contado":3089.7,"csi":3433.0,"cuota1":476.44,"cuota2_12":481,"total":5767.44},{"modelo":"Apple Iphone 16 256GB 5G","marca":"Apple","gama":"Premium","contado":3349.8,"csi":3722.0,"cuota1":521.96,"cuota2_12":521,"total":6252.96},{"modelo":"Apple Iphone 16 Pro 512GB 5G","marca":"Apple","gama":"Premium","contado":5689.8,"csi":6322.0,"cuota1":885.96,"cuota2_12":885,"total":10620.96},{"modelo":"PK OPPORENO14F SW BK 256GB","marca":"Oppo","gama":"Pack","contado":1929.6,"csi":2144.0,"cuota1":301.92,"cuota2_12":300,"total":3601.92},{"modelo":"Motorola Moto E15","marca":"Motorola","gama":"Entry Smart","contado":259.2,"csi":288.0,"cuota1":43.84,"cuota2_12":40,"total":483.84},{"modelo":"Motorola Moto G15","marca":"Motorola","gama":"Mid","contado":379.8,"csi":422.0,"cuota1":59.96,"cuota2_12":59,"total":708.96},{"modelo":"Oppo A5 Pro 256GB 5G","marca":"Oppo","gama":"Mid","contado":999.0,"csi":1110.0,"cuota1":159.8,"cuota2_12":155,"total":1864.8},{"modelo":"Vivo V40 SE 5G","marca":"Vivo","gama":"High","contado":999.0,"csi":1110.0,"cuota1":159.8,"cuota2_12":155,"total":1864.8},{"modelo":"Xiaomi 14T 512GB 5G","marca":"Xiaomi","gama":"Premium","contado":1549.8,"csi":1722.0,"cuota1":241.96,"cuota2_12":241,"total":2892.96},{"modelo":"Apple Iphone 16 Plus 256GB 5G","marca":"Apple","gama":"Premium","contado":3899.7,"csi":4333.0,"cuota1":602.44,"cuota2_12":607,"total":7279.44},{"modelo":"Apple Iphone 16 Pro Max 256GB 5G","marca":"Apple","gama":"Premium","contado":5269.5,"csi":5855.0,"cuota1":816.4,"cuota2_12":820,"total":9836.4},{"modelo":"PK AP IPH 16PM BT 256GB APP 2G","marca":"Otros","gama":"Premium","contado":5929.2,"csi":6588.0,"cuota1":925.84,"cuota2_12":922,"total":11067.84},{"modelo":"Samsung Galaxy A36 256GB 5G","marca":"Samsung","gama":"High","contado":1109.7,"csi":1233.0,"cuota1":168.44,"cuota2_12":173,"total":2071.44},{"modelo":"Honor Magic 6 Lite 256GB 5G","marca":"Honor","gama":"High","contado":549.0,"csi":610.0,"cuota1":89.8,"cuota2_12":85,"total":1024.8},{"modelo":"Samsung Galaxy A25 5G","marca":"Samsung","gama":"High","contado":389.7,"csi":433.0,"cuota1":56.44,"cuota2_12":61,"total":727.44},{"modelo":"Vivo V50 Lite 256GB 5G","marca":"Vivo","gama":"High","contado":1199.7,"csi":1333.0,"cuota1":182.44,"cuota2_12":187,"total":2239.44},{"modelo":"Honor 200 512GB 5G","marca":"Honor","gama":"Premium","contado":649.8,"csi":722.0,"cuota1":101.96,"cuota2_12":101,"total":1212.96},{"modelo":"Motorola Moto G24 Power","marca":"Motorola","gama":"Mid","contado":129.6,"csi":144.0,"cuota1":21.92,"cuota2_12":20,"total":241.92},{"modelo":"Oppo A40 4G","marca":"Oppo","gama":"Mid","contado":429.3,"csi":477.0,"cuota1":64.36,"cuota2_12":67,"total":801.36},{"modelo":"PKME XIARN14MB 256GB INC RB6AB","marca":"Xiaomi","gama":"Mid","contado":789.3,"csi":877.0,"cuota1":120.36,"cuota2_12":123,"total":1473.36},{"modelo":"Xiaomi Redmi Note 14 5G","marca":"Xiaomi","gama":"Mid","contado":749.7,"csi":833.0,"cuota1":112.44,"cuota2_12":117,"total":1399.44},{"modelo":"Xiaomi Redmi Note 14 Pro Plus 5G","marca":"Xiaomi","gama":"High","contado":1399.5,"csi":1555.0,"cuota1":214.4,"cuota2_12":218,"total":2612.4},{"modelo":"Honor 200 Pro 512GB 5G","marca":"Honor","gama":"Premium","contado":949.5,"csi":1055.0,"cuota1":144.4,"cuota2_12":148,"total":1772.4},{"modelo":"Motorola Moto G85 256GB 5G","marca":"Motorola","gama":"Mid","contado":329.4,"csi":366.0,"cuota1":53.88,"cuota2_12":51,"total":614.88},{"modelo":"Oppo A60 4G","marca":"Oppo","gama":"Mid","contado":469.8,"csi":522.0,"cuota1":73.96,"cuota2_12":73,"total":876.96},{"modelo":"Oppo Reno 13F 512GB 5G","marca":"Oppo","gama":"High","contado":1229.4,"csi":1366.0,"cuota1":193.88,"cuota2_12":191,"total":2294.88},{"modelo":"PKME HONX8CGR 256GB INC HCW21B","marca":"Honor","gama":"Mid","contado":1059.3,"csi":1177.0,"cuota1":162.36,"cuota2_12":165,"total":1977.36},{"modelo":"Honor X6B 256GB 5G","marca":"Honor","gama":"Mid","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"PKME HONX6B 256GB MBK INC MAH2","marca":"Honor","gama":"Pack","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"Samsung Galaxy S24 Ultra 256GB 5G","marca":"Samsung","gama":"Premium","contado":3829.5,"csi":4255.0,"cuota1":592.4,"cuota2_12":596,"total":7148.4},{"modelo":"Samsung Galaxy S25 128GB 5G","marca":"Samsung","gama":"Premium","contado":3199.5,"csi":3555.0,"cuota1":494.4,"cuota2_12":498,"total":5972.4},{"modelo":"Honor 400 Pro 512GB 5G","marca":"Honor","gama":"Premium","contado":2939.4,"csi":3266.0,"cuota1":459.88,"cuota2_12":457,"total":5486.88},{"modelo":"Motorola Moto Edge 60 Pro 512GB 5G","marca":"Motorola","gama":"Premium","contado":1949.4,"csi":2166.0,"cuota1":305.88,"cuota2_12":303,"total":3638.88},{"modelo":"Oppo Reno 13F 256GB 5G","marca":"Oppo","gama":"High","contado":1159.2,"csi":1288.0,"cuota1":183.84,"cuota2_12":180,"total":2163.84},{"modelo":"Samsung Galaxy S25 Plus 256GB 5G","marca":"Samsung","gama":"Premium","contado":3399.3,"csi":3777.0,"cuota1":526.36,"cuota2_12":529,"total":6345.36},{"modelo":"Xiaomi Redmi Note 14 Pro 5G","marca":"Xiaomi","gama":"High","contado":1069.2,"csi":1188.0,"cuota1":169.84,"cuota2_12":166,"total":1995.84},{"modelo":"Zte Blade A55","marca":"ZTE","gama":"Entry Smart","contado":199.8,"csi":222.0,"cuota1":31.96,"cuota2_12":31,"total":372.96},{"modelo":"Honor X5C Plus","marca":"Honor","gama":"Entry Smart","contado":469.8,"csi":522.0,"cuota1":73.96,"cuota2_12":73,"total":876.96},{"modelo":"PK MOTOEDGE50FUS256GB AZ AUDBT","marca":"Motorola","gama":"High","contado":699.3,"csi":777.0,"cuota1":106.36,"cuota2_12":109,"total":1305.36},{"modelo":"PK MOTOEDGE50FUS256GB RS AUDBT","marca":"Motorola","gama":"High","contado":699.3,"csi":777.0,"cuota1":106.36,"cuota2_12":109,"total":1305.36},{"modelo":"PK MOTOEDGE50FUS256GB VD AUDBT","marca":"Motorola","gama":"High","contado":699.3,"csi":777.0,"cuota1":106.36,"cuota2_12":109,"total":1305.36},{"modelo":"ZTE Redmagic 9S Pro 5G","marca":"ZTE","gama":"Premium","contado":2599.2,"csi":2888.0,"cuota1":407.84,"cuota2_12":404,"total":4851.84},{"modelo":"Vivo Y31 512GB 5G","marca":"Vivo","gama":"High","contado":1159.2,"csi":1288.0,"cuota1":183.84,"cuota2_12":180,"total":2163.84},{"modelo":"Vivo Y39 256GB 5G","marca":"Vivo","gama":"Mid","contado":939.6,"csi":1044.0,"cuota1":147.92,"cuota2_12":146,"total":1753.92},{"modelo":"Apple Iphone Air 256GB 5G","marca":"Apple","gama":"Premium","contado":3749.4,"csi":4166.0,"cuota1":585.88,"cuota2_12":583,"total":6998.88},{"modelo":"Zte Blade V60 Design","marca":"ZTE","gama":"Mid","contado":349.2,"csi":388.0,"cuota1":57.84,"cuota2_12":54,"total":651.84},{"modelo":"ZTE Blade A75 256GB 5G","marca":"ZTE","gama":"Mid","contado":359.1,"csi":399.0,"cuota1":54.32,"cuota2_12":56,"total":670.32},{"modelo":"Motorola Moto Edge 50 Pro 5G","marca":"Motorola","gama":"Premium","contado":1459.8,"csi":1622.0,"cuota1":227.96,"cuota2_12":227,"total":2724.96},{"modelo":"Xiaomi Redmi 14c","marca":"Xiaomi","gama":"Entry Smart","contado":219.6,"csi":244.0,"cuota1":35.92,"cuota2_12":34,"total":409.92},{"modelo":"Oppo A80 5G","marca":"Oppo","gama":"Mid","contado":519.3,"csi":577.0,"cuota1":78.36,"cuota2_12":81,"total":969.36},{"modelo":"Samsung Galaxy A35 5G","marca":"Samsung","gama":"High","contado":459.0,"csi":510.0,"cuota1":75.8,"cuota2_12":71,"total":856.8},{"modelo":"Xiaomi Redmi 13 256GB 4G","marca":"Xiaomi","gama":"Mid","contado":299.7,"csi":333.0,"cuota1":42.44,"cuota2_12":47,"total":559.44},{"modelo":"Honor Magic 7 lite 512GB 5G","marca":"Honor","gama":"High","contado":999.0,"csi":1110.0,"cuota1":159.8,"cuota2_12":155,"total":1864.8},{"modelo":"Motorola Moto Edge 60 512GB 5G","marca":"Motorola","gama":"High","contado":1299.6,"csi":1444.0,"cuota1":203.92,"cuota2_12":202,"total":2425.92},{"modelo":"Apple Iphone 16 Pro 128GB 5G","marca":"Apple","gama":"Premium","contado":3619.8,"csi":4022.0,"cuota1":563.96,"cuota2_12":563,"total":6756.96},{"modelo":"Zte Nubia Air 256GB 5G","marca":"ZTE","gama":"Mid","contado":959.4,"csi":1066.0,"cuota1":151.88,"cuota2_12":149,"total":1790.88},{"modelo":"Oppo Reno 14F 512GB 5G","marca":"Oppo","gama":"High","contado":1899.0,"csi":2110.0,"cuota1":299.8,"cuota2_12":295,"total":3544.8},{"modelo":"Xiaomi 15T 512GB 5G","marca":"Xiaomi","gama":"Premium","contado":1999.8,"csi":2222.0,"cuota1":311.96,"cuota2_12":311,"total":3732.96},{"modelo":"Samsung Galaxy A06 128GB 5G","marca":"Samsung","gama":"Mid","contado":349.2,"csi":388.0,"cuota1":57.84,"cuota2_12":54,"total":651.84},{"modelo":"Honor 200 256GB 5G","marca":"Honor","gama":"Premium","contado":359.1,"csi":399.0,"cuota1":54.32,"cuota2_12":56,"total":670.32},{"modelo":"Honor 200 Smart 256GB 5G","marca":"Honor","gama":"Mid","contado":349.2,"csi":388.0,"cuota1":57.84,"cuota2_12":54,"total":651.84},{"modelo":"Honor X9C Smart 256GB 5G","marca":"Honor","gama":"Mid","contado":549.0,"csi":610.0,"cuota1":89.8,"cuota2_12":85,"total":1024.8},{"modelo":"Samsung Galaxy S24 FE 256GB 5G","marca":"Samsung","gama":"Premium","contado":1959.3,"csi":2177.0,"cuota1":302.36,"cuota2_12":305,"total":3657.36},{"modelo":"Honor Magic 7 Pro 512GB 5G","marca":"Honor","gama":"Premium","contado":3359.7,"csi":3733.0,"cuota1":518.44,"cuota2_12":523,"total":6271.44},{"modelo":"Honor X5B Plus","marca":"Honor","gama":"Mid","contado":169.2,"csi":188.0,"cuota1":29.84,"cuota2_12":26,"total":315.84},{"modelo":"Samsung Galaxy A07 128GB 4G","marca":"Samsung","gama":"Entry Smart","contado":399.6,"csi":444.0,"cuota1":63.92,"cuota2_12":62,"total":745.92},{"modelo":"PK SGLXYA17128GB BK INC ALT","marca":"Samsung","gama":"Mid","contado":589.5,"csi":655.0,"cuota1":88.4,"cuota2_12":92,"total":1100.4},{"modelo":"PK XIAORN15256GB BK INC ALT","marca":"Xiaomi","gama":"Mid","contado":959.4,"csi":1066.0,"cuota1":151.88,"cuota2_12":149,"total":1790.88},{"modelo":"Motorola Moto G06 128GB 4G","marca":"Motorola","gama":"Low","contado":339.3,"csi":377.0,"cuota1":50.36,"cuota2_12":53,"total":633.36},{"modelo":"Xiaomi 15 Ultra 512GB 5G","marca":"Xiaomi","gama":"Premium","contado":3999.6,"csi":4444.0,"cuota1":623.92,"cuota2_12":622,"total":7465.92},{"modelo":"Motorola Moto G06 256GB 4G","marca":"Motorola","gama":"Low","contado":399.6,"csi":444.0,"cuota1":63.92,"cuota2_12":62,"total":745.92},{"modelo":"Apple Iphone 16 Plus 128GB 5G","marca":"Apple","gama":"Premium","contado":2899.8,"csi":3222.0,"cuota1":451.96,"cuota2_12":451,"total":5412.96},{"modelo":"ZTE Nubia Focus 2 256GB 5G","marca":"ZTE","gama":"Mid","contado":599.4,"csi":666.0,"cuota1":95.88,"cuota2_12":93,"total":1118.88},{"modelo":"Apple Iphone 16e 128GB 5G","marca":"Apple","gama":"Premium","contado":1999.8,"csi":2222.0,"cuota1":311.96,"cuota2_12":311,"total":3732.96},{"modelo":"PKME IPH16EB 128GB INC 20W USB","marca":"Apple","gama":"Pack","contado":2029.5,"csi":2255.0,"cuota1":312.4,"cuota2_12":316,"total":3788.4},{"modelo":"PK APPL IPH 16E B 128GB AP 4GN","marca":"Apple","gama":"Premium","contado":2359.8,"csi":2622.0,"cuota1":367.96,"cuota2_12":367,"total":4404.96},{"modelo":"Zte Blade A36 64GB 4G","marca":"ZTE","gama":"Low","contado":279.0,"csi":310.0,"cuota1":47.8,"cuota2_12":43,"total":520.8},{"modelo":"Xiaomi 17 Ultra 512GB 5G","marca":"Xiaomi","gama":"Premium","contado":5499.0,"csi":6110.0,"cuota1":859.8,"cuota2_12":855,"total":10264.8},{"modelo":"Motorola Moto G35 256GB 5G","marca":"Motorola","gama":"Mid","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"Samsung Galaxy A17 128GB 5G","marca":"Samsung","gama":"Mid","contado":639.0,"csi":710.0,"cuota1":103.8,"cuota2_12":99,"total":1192.8},{"modelo":"Samsung Galaxy A26 128GB 5G","marca":"Samsung","gama":"High","contado":819.0,"csi":910.0,"cuota1":131.8,"cuota2_12":127,"total":1528.8},{"modelo":"Xiaomi Redmi A5 64GB","marca":"Xiaomi","gama":"Entry Smart","contado":279.0,"csi":310.0,"cuota1":47.8,"cuota2_12":43,"total":520.8},{"modelo":"Motorola Moto G56 256GB 5G","marca":"Motorola","gama":"Mid","contado":709.2,"csi":788.0,"cuota1":113.84,"cuota2_12":110,"total":1323.84},{"modelo":"Samsung ZFLIP 7","marca":"Samsung","gama":"Premium","contado":3039.3,"csi":3377.0,"cuota1":470.36,"cuota2_12":473,"total":5673.36},{"modelo":"Honor X6D 256GB 5G","marca":"Honor","gama":"Mid","contado":599.4,"csi":666.0,"cuota1":95.88,"cuota2_12":93,"total":1118.88},{"modelo":"Motorola Moto G77 256GB 5G","marca":"Motorola","gama":"Mid","contado":899.1,"csi":999.0,"cuota1":138.32,"cuota2_12":140,"total":1678.32},{"modelo":"Motorola Moto Edge 70 fusion 256GB 5G","marca":"Motorola","gama":"High","contado":1139.4,"csi":1266.0,"cuota1":179.88,"cuota2_12":177,"total":2126.88},{"modelo":"Samsung Galaxy A57 256GB 5G","marca":"Samsung","gama":"Premium","contado":1659.6,"csi":1844.0,"cuota1":259.92,"cuota2_12":258,"total":3097.92},{"modelo":"Honor X8C 256GB 5G","marca":"Honor","gama":"Mid","contado":989.1,"csi":1099.0,"cuota1":152.32,"cuota2_12":154,"total":1846.32},{"modelo":"Samsung Fold 7","marca":"Samsung","gama":"Premium","contado":7319.7,"csi":8133.0,"cuota1":1134.44,"cuota2_12":1139,"total":13663.44},{"modelo":"ZTE Nubia Air 512GB 5G","marca":"ZTE","gama":"High","contado":1189.8,"csi":1322.0,"cuota1":185.96,"cuota2_12":185,"total":2220.96},{"modelo":"ZTE Blade A56 Pro 128GB 4G","marca":"ZTE","gama":"Entry Smart","contado":319.5,"csi":355.0,"cuota1":46.4,"cuota2_12":50,"total":596.4},{"modelo":"Xiaomi Redmi A5 128GB","marca":"Xiaomi","gama":"Entry Smart","contado":349.2,"csi":388.0,"cuota1":57.84,"cuota2_12":54,"total":651.84},{"modelo":"Oppo A5X 128GB 4G","marca":"Oppo","gama":"Mid","contado":489.6,"csi":544.0,"cuota1":77.92,"cuota2_12":76,"total":913.92},{"modelo":"Motorola Moto Edge 60 fusion 256GB 5G","marca":"Motorola","gama":"High","contado":1049.4,"csi":1166.0,"cuota1":165.88,"cuota2_12":163,"total":1958.88},{"modelo":"Vivo V60 Lite 256GB 5G","marca":"Vivo","gama":"High","contado":1439.1,"csi":1599.0,"cuota1":222.32,"cuota2_12":224,"total":2686.32},{"modelo":"Samsung Galaxy S24 FE 128GB 5G","marca":"Samsung","gama":"Premium","contado":1699.2,"csi":1888.0,"cuota1":267.84,"cuota2_12":264,"total":3171.84},{"modelo":"Xiaomi 15T Pro 512GB 5G","marca":"Xiaomi","gama":"Premium","contado":2899.8,"csi":3222.0,"cuota1":451.96,"cuota2_12":451,"total":5412.96},{"modelo":"Apple Iphone Air 512GB 5G","marca":"Apple","gama":"Premium","contado":3499.2,"csi":3888.0,"cuota1":547.84,"cuota2_12":544,"total":6531.84},{"modelo":"Samsung Galaxy S26 Plus 256GB 5G","marca":"Samsung","gama":"Premium","contado":3999.6,"csi":4444.0,"cuota1":623.92,"cuota2_12":622,"total":7465.92},{"modelo":"Samsung Galaxy S26 Ultra 256GB 5G","marca":"Samsung","gama":"Premium","contado":4999.5,"csi":5555.0,"cuota1":774.4,"cuota2_12":778,"total":9332.4},{"modelo":"PK SGLXYS26 BK 256GB INC BD4","marca":"Samsung","gama":"Premium","contado":4349.7,"csi":4833.0,"cuota1":672.44,"cuota2_12":677,"total":8119.44},{"modelo":"PK SGLXYS26UT BK 256GB INC BD4","marca":"Samsung","gama":"Premium","contado":5869.8,"csi":6522.0,"cuota1":913.96,"cuota2_12":913,"total":10956.96},{"modelo":"Motorola Moto Edge 70 512GB 5G","marca":"Motorola","gama":"High","contado":1799.1,"csi":1999.0,"cuota1":278.32,"cuota2_12":280,"total":3358.32},{"modelo":"Honor X5D 128GB 4G","marca":"Honor","gama":"Low","contado":509.4,"csi":566.0,"cuota1":81.88,"cuota2_12":79,"total":950.88},{"modelo":"PKME XIRMIA5 64GB BK INC MAH2","marca":"Xiaomi","gama":"Pack","contado":279.0,"csi":310.0,"cuota1":47.8,"cuota2_12":43,"total":520.8},{"modelo":"Samsung Galaxy A07 64GB 4G","marca":"Samsung","gama":"Entry Smart","contado":309.6,"csi":344.0,"cuota1":49.92,"cuota2_12":48,"total":577.92},{"modelo":"Honor X5c","marca":"Honor","gama":"Entry Smart","contado":379.8,"csi":422.0,"cuota1":59.96,"cuota2_12":59,"total":708.96},{"modelo":"ZTE Blade A76 256GB 5G","marca":"ZTE","gama":"Mid","contado":449.1,"csi":499.0,"cuota1":68.32,"cuota2_12":70,"total":838.32},{"modelo":"PKME SGXYA16 128GB BK INC MAH2","marca":"Samsung","gama":"Pack","contado":229.5,"csi":255.0,"cuota1":32.4,"cuota2_12":36,"total":428.4},{"modelo":"Xiaomi Redmi 15C 256GB 4G","marca":"Xiaomi","gama":"Entry Smart","contado":469.8,"csi":522.0,"cuota1":73.96,"cuota2_12":73,"total":876.96},{"modelo":"Xiaomi Redmi 15 4G","marca":"Xiaomi","gama":"Mid","contado":649.8,"csi":722.0,"cuota1":101.96,"cuota2_12":101,"total":1212.96},{"modelo":"Vivo Y29S 256GB 5G","marca":"Vivo","gama":"Mid","contado":709.2,"csi":788.0,"cuota1":113.84,"cuota2_12":110,"total":1323.84},{"modelo":"Motorola Moto Edge 50 Fusion 5G","marca":"Motorola","gama":"High","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"Oppo A6X 256GB 5G","marca":"Oppo","gama":"Mid","contado":799.2,"csi":888.0,"cuota1":127.84,"cuota2_12":124,"total":1491.84},{"modelo":"Honor X7D 256GB 5G","marca":"Honor","gama":"Mid","contado":709.2,"csi":788.0,"cuota1":113.84,"cuota2_12":110,"total":1323.84},{"modelo":"ZTE Nubia Neo3 256GB 5G","marca":"ZTE","gama":"Mid","contado":689.4,"csi":766.0,"cuota1":109.88,"cuota2_12":107,"total":1286.88},{"modelo":"Samsung Galaxy A26 256GB 5G","marca":"Samsung","gama":"Mid","contado":909.0,"csi":1010.0,"cuota1":145.8,"cuota2_12":141,"total":1696.8},{"modelo":"Motorola Moto G86 Power 256GB 5G","marca":"Motorola","gama":"Mid","contado":919.8,"csi":1022.0,"cuota1":143.96,"cuota2_12":143,"total":1716.96},{"modelo":"Oppo A5 256GB 5G","marca":"Oppo","gama":"Mid","contado":1009.8,"csi":1122.0,"cuota1":157.96,"cuota2_12":157,"total":1884.96},{"modelo":"Samsung Galaxy A36 128GB 5G","marca":"Samsung","gama":"High","contado":1079.1,"csi":1199.0,"cuota1":166.32,"cuota2_12":168,"total":2014.32},{"modelo":"Xiaomi Redmi Note 15 256GB 5G","marca":"Xiaomi","gama":"Mid","contado":899.1,"csi":999.0,"cuota1":138.32,"cuota2_12":140,"total":1678.32},{"modelo":"PKME SGLXYA36B 128GB INC 25W","marca":"Samsung","gama":"High","contado":1139.4,"csi":1266.0,"cuota1":179.88,"cuota2_12":177,"total":2126.88},{"modelo":"Honor 400 Lite 256GB 5G","marca":"Honor","gama":"High","contado":1109.7,"csi":1233.0,"cuota1":168.44,"cuota2_12":173,"total":2071.44},{"modelo":"Oppo A6 Pro 256GB 5G","marca":"Oppo","gama":"High","contado":1369.8,"csi":1522.0,"cuota1":213.96,"cuota2_12":213,"total":2556.96},{"modelo":"Xiaomi Redmi Note 15 Pro 512GB 5G","marca":"Xiaomi","gama":"High","contado":1299.6,"csi":1444.0,"cuota1":203.92,"cuota2_12":202,"total":2425.92},{"modelo":"Samsung Galaxy A56 256GB 5G","marca":"Samsung","gama":"High","contado":1329.3,"csi":1477.0,"cuota1":204.36,"cuota2_12":207,"total":2481.36},{"modelo":"Honor Magic 8 Lite 512GB 5G","marca":"Honor","gama":"High","contado":1549.8,"csi":1722.0,"cuota1":241.96,"cuota2_12":241,"total":2892.96},{"modelo":"PKME SGLXYA56AG 256GB INC 25W","marca":"Samsung","gama":"High","contado":1389.6,"csi":1544.0,"cuota1":217.92,"cuota2_12":216,"total":2593.92},{"modelo":"Honor 400 512GB 5G","marca":"Honor","gama":"Premium","contado":1769.4,"csi":1966.0,"cuota1":277.88,"cuota2_12":275,"total":3302.88},{"modelo":"Oppo Reno 14F 256GB 5G","marca":"Oppo","gama":"High","contado":1899.0,"csi":2110.0,"cuota1":299.8,"cuota2_12":295,"total":3544.8},{"modelo":"Xiaomi Redmi Note 15 Pro Plus 512GB 5G","marca":"Xiaomi","gama":"High","contado":1799.1,"csi":1999.0,"cuota1":278.32,"cuota2_12":280,"total":3358.32},{"modelo":"Apple Iphone 13 128GB","marca":"Apple","gama":"Premium","contado":1999.8,"csi":2222.0,"cuota1":311.96,"cuota2_12":311,"total":3732.96},{"modelo":"PKIPH13 128GB STL INC AIRP2GN","marca":"Apple","gama":"Premium","contado":2610.9,"csi":2901.0,"cuota1":407.68,"cuota2_12":406,"total":4873.68},{"modelo":"PKAPIPH13128GBMD INC AIRP2GEN","marca":"Apple","gama":"Premium","contado":2502.9,"csi":2781.0,"cuota1":393.08,"cuota2_12":389,"total":4672.08},{"modelo":"PKME IPH13MD 128GB INC 20W USB","marca":"Apple","gama":"Pack","contado":1839.6,"csi":2044.0,"cuota1":287.92,"cuota2_12":286,"total":3433.92},{"modelo":"PK APPL IPH 13 MD 128GB AP 4GN","marca":"Apple","gama":"Premium","contado":2139.3,"csi":2377.0,"cuota1":330.36,"cuota2_12":333,"total":3993.36},{"modelo":"Samsung Galaxy S25 FE 128GB 5G","marca":"Samsung","gama":"Premium","contado":2079.0,"csi":2310.0,"cuota1":327.8,"cuota2_12":323,"total":3880.8},{"modelo":"Apple Iphone 15 128GB 5G","marca":"Apple","gama":"Premium","contado":2719.8,"csi":3022.0,"cuota1":423.96,"cuota2_12":423,"total":5076.96},{"modelo":"PK APLIPH15 BK INC AIRPRO","marca":"Apple","gama":"Premium","contado":3618.9,"csi":4021.0,"cuota1":562.28,"cuota2_12":563,"total":6755.28},{"modelo":"Samsung Galaxy S25 FE 256GB 5G","marca":"Samsung","gama":"Premium","contado":2299.5,"csi":2555.0,"cuota1":354.4,"cuota2_12":358,"total":4292.4},{"modelo":"Apple Iphone 16 128GB 5G","marca":"Apple","gama":"Premium","contado":3149.1,"csi":3499.0,"cuota1":488.32,"cuota2_12":490,"total":5878.32},{"modelo":"Apple Iphone 17 256GB 5G","marca":"Apple","gama":"Premium","contado":3669.3,"csi":4077.0,"cuota1":568.36,"cuota2_12":571,"total":6849.36},{"modelo":"Apple Iphone 17 512GB 5G","marca":"Apple","gama":"Premium","contado":4519.8,"csi":5022.0,"cuota1":703.96,"cuota2_12":703,"total":8436.96},{"modelo":"Samsung Galaxy S25 Ultra 256GB 5G","marca":"Samsung","gama":"Premium","contado":3999.6,"csi":4444.0,"cuota1":623.92,"cuota2_12":622,"total":7465.92},{"modelo":"Apple Iphone 16 Pro 256GB 5G","marca":"Apple","gama":"Premium","contado":3649.5,"csi":4055.0,"cuota1":564.4,"cuota2_12":568,"total":6812.4},{"modelo":"Apple Iphone 17 Pro 256GB 5G","marca":"Apple","gama":"Premium","contado":4949.1,"csi":5499.0,"cuota1":768.32,"cuota2_12":770,"total":9238.32},{"modelo":"Apple Iphone 17 Pro Max 256GB 5G","marca":"Apple","gama":"Premium","contado":5369.4,"csi":5966.0,"cuota1":837.88,"cuota2_12":835,"total":10022.88},{"modelo":"Apple Iphone 17 Pro 512GB 5G","marca":"Apple","gama":"Premium","contado":5789.7,"csi":6433.0,"cuota1":896.44,"cuota2_12":901,"total":10807.44},{"modelo":"Apple Iphone 17 Pro Max 512GB 5G","marca":"Apple","gama":"Premium","contado":6219.0,"csi":6910.0,"cuota1":971.8,"cuota2_12":967,"total":11608.8},{"modelo":"Xiaomi Redmi 15 256GB 5G","marca":"Xiaomi","gama":"Mid","contado":719.1,"csi":799.0,"cuota1":110.32,"cuota2_12":112,"total":1342.32},{"modelo":"Honor Magic 8 Pro 512GB 5G","marca":"Honor","gama":"Premium","contado":4479.3,"csi":4977.0,"cuota1":694.36,"cuota2_12":697,"total":8361.36},{"modelo":"Samsung Galaxy S26 256GB 5G","marca":"Samsung","gama":"Premium","contado":3599.1,"csi":3999.0,"cuota1":558.32,"cuota2_12":560,"total":6718.32},{"modelo":"Samsung Galaxy A37 256GB 5G","marca":"Samsung","gama":"High","contado":1359.0,"csi":1510.0,"cuota1":215.8,"cuota2_12":211,"total":2536.8},{"modelo":"Vivo Y31 256GB 5G","marca":"Vivo","gama":"Mid","contado":1109.7,"csi":1233.0,"cuota1":168.44,"cuota2_12":173,"total":2071.44},{"modelo":"Vivo V70 FE 256GB 5G","marca":"Vivo","gama":"High","contado":1779.3,"csi":1977.0,"cuota1":274.36,"cuota2_12":277,"total":3321.36},{"modelo":"Vivo X300 Pro 512GB 5G","marca":"Vivo","gama":"Premium","contado":5109.3,"csi":5677.0,"cuota1":792.36,"cuota2_12":795,"total":9537.36},{"modelo":"Zte Nubia Neo5 256GB 5G","marca":"ZTE","gama":"Mid","contado":979.2,"csi":1088.0,"cuota1":155.84,"cuota2_12":152,"total":1827.84},{"modelo":"Motorola Moto G67 256GB 5G","marca":"Motorola","gama":"Mid","contado":819.0,"csi":910.0,"cuota1":131.8,"cuota2_12":127,"total":1528.8},{"modelo":"Oppo A6C 128GB 4G","marca":"Oppo","gama":"Mid","contado":549.0,"csi":610.0,"cuota1":89.8,"cuota2_12":85,"total":1024.8},{"modelo":"Honor X8D 256GB 4G","marca":"Honor","gama":"Mid","contado":1109.7,"csi":1233.0,"cuota1":168.44,"cuota2_12":173,"total":2071.44},{"modelo":"Honor 600e 512GB 5G","marca":"Honor","gama":"Premium","contado":1999.8,"csi":2222.0,"cuota1":311.96,"cuota2_12":311,"total":3732.96},{"modelo":"Vivo Y11 128GB 5G","marca":"Vivo","gama":"Mid","contado":679.5,"csi":755.0,"cuota1":102.4,"cuota2_12":106,"total":1268.4},{"modelo":"Vivo Y21 256GB 5G","marca":"Vivo","gama":"Mid","contado":869.4,"csi":966.0,"cuota1":137.88,"cuota2_12":135,"total":1622.88},{"modelo":"Samsung Galaxy A16 128GB 5G","marca":"Samsung","gama":"Mid","contado":229.5,"csi":255.0,"cuota1":32.4,"cuota2_12":36,"total":428.4},{"modelo":"Honor 600 512GB 5G","marca":"Honor","gama":"Premium","contado":2329.2,"csi":2588.0,"cuota1":365.84,"cuota2_12":362,"total":4347.84},{"modelo":"Honor 600 Pro 512GB 5G","marca":"Honor","gama":"Premium","contado":3439.8,"csi":3822.0,"cuota1":535.96,"cuota2_12":535,"total":6420.96},{"modelo":"Xiaomi Redmi A7 pro","marca":"Xiaomi","gama":"Low","contado":499.5,"csi":555.0,"cuota1":74.4,"cuota2_12":78,"total":932.4},{"modelo":"PK SGLXYA26 BK 128GB INC BM2","marca":"Samsung","gama":"High","contado":819.0,"csi":910.0,"cuota1":131.8,"cuota2_12":127,"total":1528.8},{"modelo":"PK SGLXYA26 BK 128GB INC BTR","marca":"Samsung","gama":"High","contado":819.0,"csi":910.0,"cuota1":131.8,"cuota2_12":127,"total":1528.8},{"modelo":"PK SGLXYA26 BK 128GB INC BTN","marca":"Samsung","gama":"High","contado":819.0,"csi":910.0,"cuota1":131.8,"cuota2_12":127,"total":1528.8},{"modelo":"PK HON200SMR 256GB W INC BM2","marca":"Honor","gama":"Mid","contado":349.2,"csi":388.0,"cuota1":57.84,"cuota2_12":54,"total":651.84},{"modelo":"PK MOTEDG60F A 256GB BM2","marca":"Motorola","gama":"High","contado":1049.4,"csi":1166.0,"cuota1":165.88,"cuota2_12":163,"total":1958.88},{"modelo":"PK MOTEDG60F A 256GB INC BTR","marca":"Motorola","gama":"High","contado":1049.4,"csi":1166.0,"cuota1":165.88,"cuota2_12":163,"total":1958.88},{"modelo":"PK MOTEDG60F A 256GB INC BTN","marca":"Motorola","gama":"High","contado":1049.4,"csi":1166.0,"cuota1":165.88,"cuota2_12":163,"total":1958.88},{"modelo":"PK XIAOMIRN14 MDBK INC BTHSPK2","marca":"Xiaomi","gama":"Mid","contado":749.7,"csi":833.0,"cuota1":112.44,"cuota2_12":117,"total":1399.44},{"modelo":"PK XIAOMIRN14 MDBK INC BAT10K","marca":"Xiaomi","gama":"Mid","contado":749.7,"csi":833.0,"cuota1":112.44,"cuota2_12":117,"total":1399.44}];

const BO=['Todos','Apple','Samsung','Xiaomi','Motorola','Honor','Oppo','Vivo','ZTE','Huawei'];
let AB='Todos', SEQ=null, DDI=[], editMode=false, speechPlain='';

const fmt = n => 'S/ ' + Number(n).toFixed(2);
let IMG_FILTER = false;
let IMG_FILTER_F = false;

function toggleImgFilter(){
  IMG_FILTER = !IMG_FILTER;
  const btn = document.getElementById('img-filter-btn');
  btn.classList.toggle('active', IMG_FILTER);
  renderList();
}

function toggleImgFilterF(){
  IMG_FILTER_F = !IMG_FILTER_F;
  const btn = document.getElementById('img-filter-btn-f');
  btn.classList.toggle('active', IMG_FILTER_F);
  renderFinanciables();
}

let FOTOS={};
let FOTO_SLOT=1;
function fotosOf(modelo){ const f=FOTOS[normNombre(modelo)]; return (f&&f.fotos)||[]; }
function fotoUrl(modelo,w,i=0){
  const f=fotosOf(modelo)[i]; if(!f||!f.url) return null;
  return f.url.replace('/image/upload/','/image/upload/f_auto,q_auto'+(w?',w_'+w:'')+'/');
}
function thumbFor(modelo){ return fotoUrl(modelo,160) || `../assets/img/${modelo}.png`; }

function hasImg(modelo){
  if(Object.keys(FOTOS).length) return fotosOf(modelo).length>0;
  // Check by attempting to match with CAT_PRODUCTS OR by trying img path
  // We use a precomputed set if available, else rely on CAT_PRODUCTS names
  if(typeof _IMG_CACHE !== 'undefined') return _IMG_CACHE.has(normNombre(modelo));
  if(typeof CAT_PRODUCTS !== 'undefined'){
    return CAT_PRODUCTS.some(p => normNombre(p.nombre) === normNombre(modelo));
  }
  return false;
}

function gb(g){
  const l=(g||'').toLowerCase();
  if(l.includes('entry')||l.includes('smart')) return`<span class="eg ge">Entry</span>`;
  if(l==='low') return`<span class="eg gl">Low</span>`;
  if(l==='mid') return`<span class="eg gm">Mid</span>`;
  if(l==='high') return`<span class="eg gh">High</span>`;
  if(l==='premium') return`<span class="eg gp">Premium</span>`;
  if(l==='pack') return`<span class="eg gk">Pack</span>`;
  return`<span class="eg go">${g||'—'}</span>`;
}

function init(){
  const w=document.getElementById('bw'); w.innerHTML='';
  BO.filter(b=>b==='Todos'||EQ.some(e=>e.marca===b)).forEach(b=>{
    const c=document.createElement('div');
    c.className='bc'+(b==='Todos'?' active':'');
    c.textContent=b;
    c.onclick=()=>{AB=b;document.querySelectorAll('.bc').forEach(x=>x.classList.remove('active'));c.classList.add('active');renderList()};
    w.appendChild(c);
  });
  renderList();
}

function renderList(){
  const q=document.getElementById('si').value.toLowerCase();
  let F=EQ.filter(e=>vis(e,'p'));
  if(AB!=='Todos') F=F.filter(e=>e.marca===AB);
  if(q) F=F.filter(e=>e.modelo.toLowerCase().includes(q));
  if(IMG_FILTER) F=F.filter(e=>hasImg(e.modelo));
  const lc=document.getElementById('lc');
  if(!F.length){lc.innerHTML='<div class="empty"><div class="icon">🔍</div><p>No se encontraron equipos</p></div>';return}
  const G={};
  F.forEach(e=>{if(!G[e.marca])G[e.marca]=[];G[e.marca].push(e)});
  let h='';
  [...BO.filter(b=>b!=='Todos'),...Object.keys(G).filter(b=>!BO.includes(b))].forEach(br=>{
    if(!G[br])return;
    h+=`<div class="sh"><div class="st">${br}</div><div class="cnt">${G[br].length}</div></div>`;
    G[br].forEach(e=>{
      const padImg = (typeof CAT_PRODUCTS !== 'undefined') ? CAT_PRODUCTS.find(p=>normNombre(p.nombre)===normNombre(e.modelo)) : null;
      const thumb = `<img class="ec-thumb" src="${esc(thumbFor(e.modelo))}" alt="" loading="lazy" onerror="this.style.display='none'">`;
      h+=`<div class="ec" onclick="goCalc('${e.modelo.replace(/'/g,"\\'")}')">${thumb}
        <div class="el">${gb(e.gama)}<div class="em">${e.modelo}</div>
        <div class="eq">Cuotas desde <span>${fmt(e.cuota2_12)}/mes</span> · Total financiado ${fmt(e.total)}</div></div>
        <div class="er"><div class="ep">${fmt(e.contado)}</div><div class="epl">al contado</div></div>
      </div>`;
    });
  });
  lc.innerHTML=h;
}

function showTab(t){
  const K=['p','c','f','s'];
  const leaving = CUR_TAB==='s' && t!=='s';
  CUR_TAB=t;
  K.forEach(k=>{
    document.getElementById('tab-'+k).style.display=t===k?'block':'none';
    const n=document.getElementById('n'+k); if(n) n.classList.toggle('active',t===k);
  });
  document.querySelectorAll('.tab').forEach((x,i)=>x.classList.toggle('active',K[i]===t));
  document.querySelector('.filters').style.display=t==='p'?'block':'none';
  document.getElementById('imp').style.display=t==='p'?'flex':'none';
  if(leaving){
    if(VIS_DIRTY){ renderList(); if(document.getElementById('fi').value) renderFinanciables(); VIS_DIRTY=false; }
    if(SPEECH_DIRTY){ if(SEQ) calc(); SPEECH_DIRTY=false; }
  }
  window.scrollTo({top:0});
}

function goCalc(m){
  const e=EQ.find(x=>x.modelo===m);
  if(!e)return;
  showTab('c');
  setEQ(e);
  calc();
  setTimeout(()=>document.querySelector('#tab-c .content').scrollTo({top:0,behavior:'smooth'}),100);
}

function normNombre(s){ return (s||'').toLowerCase().replace(/\s+/g,' ').trim(); }

function setEQ(e){
  SEQ=e;
  document.getElementById('csi').value=e.modelo;
  document.getElementById('dd').classList.remove('open');
  document.getElementById('sen').textContent=e.modelo;
  document.getElementById('sep').textContent=fmt(e.contado)+' contado · '+fmt(e.csi)+' base cuotas';
  // Imagen a la derecha del recuadro azul
  const imgEl = document.getElementById('seb-img');
  const skuWrap = document.getElementById('seb-sku-wrap');
  const skuEl = document.getElementById('seb-sku');
  const padImg = (typeof CAT_PRODUCTS !== 'undefined') ? CAT_PRODUCTS.find(p=>normNombre(p.nombre)===normNombre(e.modelo)) : null;
  const exts = ['png','jpg','jpeg','webp'];
  const nombre = e.modelo;
  imgEl.style.display = 'none';
  imgEl.dataset.ext = 'png';
  imgEl.onerror = function(){
    const idx = exts.indexOf(this.dataset.ext);
    const nextExt = exts[idx+1];
    if(nextExt){ this.dataset.ext=nextExt; this.src=`../assets/img/${nombre}.${nextExt}`; }
    else { this.style.display='none'; }
  };
  imgEl.onload = function(){ this.style.display='block'; };
  const cf = fotoUrl(nombre,800);
  if(cf){ imgEl.onerror=function(){ this.style.display='none'; }; imgEl.src = cf; }
  else imgEl.src = `../assets/img/${nombre}.png`;
  renderFotoRow(nombre);
  // SKUs debajo
  skuCancel(); renderSku();
  document.getElementById('seb').classList.add('show');
  document.getElementById('seb-wrapper').style.display = 'flex';
}

function openImgModal(){
  const imgEl = document.getElementById('seb-img');
  if(!imgEl.src || imgEl.style.display==='none') return;
  const skuEl = document.getElementById('seb-sku');
  const el = (tag, cls, txt) => { const n=document.createElement(tag); if(cls) n.className=cls; if(txt!==undefined) n.textContent=txt; return n; };

  const overlay = el('div','imgm-overlay');
  const box = el('div','imgm-box');
  const close = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if(e.key==='Escape') close(); if(e.key==='ArrowLeft') move(-1); if(e.key==='ArrowRight') move(1); };

  const imgWrap = el('div','imgm-imgwrap');
  // Fotos del equipo (hasta 3) en alta resolución (1600 px) para verlas nítidas al ampliar
  const nFotos = SEQ ? fotosOf(SEQ.modelo).length : 0;
  let idx = 0, orig = null, cnt = null;
  const img = el('img','imgm-img'); img.alt = '';
  const show = i => {
    idx = i;
    img.src = fotoUrl(SEQ.modelo, 1600, i) || imgEl.src;
    if (orig) orig.href = fotoUrl(SEQ.modelo, 0, i) || imgEl.src;
    if (cnt) cnt.textContent = (i + 1) + ' / ' + nFotos;
  };
  const move = d => { if (nFotos > 1) show((idx + d + nFotos) % nFotos); };
  imgWrap.appendChild(img);
  if (nFotos > 1) {
    const prev = el('button','imgm-nav imgm-prev','‹'); prev.setAttribute('aria-label','Foto anterior'); prev.onclick = () => move(-1);
    const next = el('button','imgm-nav imgm-next','›'); next.setAttribute('aria-label','Foto siguiente'); next.onclick = () => move(1);
    cnt = el('div','imgm-count','');
    imgWrap.append(prev, next, cnt);
  }

  const info = el('div','imgm-info');
  info.appendChild(el('div','imgm-name', document.getElementById('sen').textContent));
  info.appendChild(el('div','imgm-lbl','📋 SKUs disponibles'));
  info.appendChild(el('div','imgm-sku', (skuEl && !skuEl.classList.contains('empty') && skuEl.textContent) || 'Sin SKU registrado'));
  if (nFotos) {
    orig = el('a','imgm-orig','🔍 Abrir foto original (para copiar)');
    orig.target = '_blank'; orig.rel = 'noopener';
    info.appendChild(orig);
    show(0);
  } else {
    img.src = imgEl.src;
  }

  const btn = el('button','imgm-close','✕'); btn.setAttribute('aria-label','Cerrar'); btn.onclick = close;

  box.append(btn, imgWrap, info);
  overlay.appendChild(box);
  overlay.onclick = e => { if(e.target===overlay) close(); };
  document.addEventListener('keydown', onKey);
  document.body.appendChild(overlay);
}

function filterDD(){
  const q=document.getElementById('csi').value.toLowerCase();
  const dd=document.getElementById('dd');
  if(!q||q.length<2){dd.classList.remove('open');return}
  DDI=EQ.filter(e=>vis(e,'c')&&e.modelo.toLowerCase().includes(q)).slice(0,25);
  if(!DDI.length){dd.classList.remove('open');return}
  dd.innerHTML=DDI.map((e,i)=>`<div class="di" onclick="pickEQ(${i})"><span>${e.modelo}</span><span class="dip">${fmt(e.csi)}</span></div>`).join('');
  dd.classList.add('open');
}

function openDD(){if(document.getElementById('csi').value.length>=2)filterDD()}
function pickEQ(i){setEQ(DDI[i]);document.getElementById('ai').value='';calc()}
document.addEventListener('click',e=>{if(!e.target.closest('.dw'))document.getElementById('dd').classList.remove('open')});

function calc(){
  if(!SEQ)return;
  const ad = parseFloat(document.getElementById('ai').value)||0;
  const e = SEQ;
  const capital = e.csi - ad;
  if(capital < 0){ toast('⚠️ El adelanto no puede superar el precio base'); return; }
  const monto = capital * 1.68;
  const c2 = Math.round(monto / 12);
  const c1 = Math.round(monto - (11 * c2));
  const tot = ad + monto;

  document.getElementById('rc').textContent   = fmt(e.contado);
  document.getElementById('rcsi').textContent = fmt(e.csi);
  document.getElementById('rci').textContent  = fmt(ad);
  document.getElementById('rca').textContent  = fmt(capital);
  document.getElementById('rc1').textContent  = fmt(c1);
  document.getElementById('rc2').textContent  = fmt(c2);
  document.getElementById('rt').textContent   = fmt(tot);

  // Generar speech (texto/emojis desde Configuración; valores siempre calculados)
  const out = buildSpeech(e,ad,c1,c2,tot);
  const sp = out.plain, spHtml = out.html;

  speechPlain = sp;
  document.getElementById('spbd').innerHTML = spHtml;
  document.getElementById('sp-edit').value = sp;

  // Salir de modo edición si estaba activo
  if(editMode) cancelEdit();

  document.getElementById('rs').classList.add('show');
}

// ── EDITAR SPEECH ──
function toggleEdit(){
  if(!editMode){
    editMode = true;
    document.getElementById('spbd').style.display = 'none';
    document.getElementById('sp-edit').style.display = 'block';
    document.getElementById('sp-edit-actions').classList.add('show');
    document.getElementById('edb').textContent = '👁️ Ver';
    document.getElementById('sp-edit').focus();
  } else {
    cancelEdit();
  }
}

function saveEdit(){
  const newText = document.getElementById('sp-edit').value;
  speechPlain = newText;
  // Convertir saltos de línea a HTML para mostrar
  const htmlVer = newText
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/\n/g,'<br>');
  document.getElementById('spbd').innerHTML = htmlVer;
  cancelEdit();
  toast('✅ Speech guardado');
}

function cancelEdit(){
  editMode = false;
  document.getElementById('spbd').style.display = 'block';
  document.getElementById('sp-edit').style.display = 'none';
  document.getElementById('sp-edit-actions').classList.remove('show');
  document.getElementById('edb').textContent = '✏️ Editar';
}

function copySpeech(){
  // Si está en modo edición, copiar lo que hay en el textarea
  const text = editMode ? document.getElementById('sp-edit').value : speechPlain;
  navigator.clipboard.writeText(text).catch(()=>{});
  const b=document.getElementById('cob');
  b.textContent='✓ Listo'; b.classList.add('copied');
  toast('¡Speech copiado!');
  setTimeout(()=>{b.textContent='📋 Copiar';b.classList.remove('copied')},2000);
}

// ── CARGAR EXCEL NUEVO ──
function loadExcel(ev){
  const file=ev.target.files[0]; if(!file)return;
  const input=ev.target;
  const fail=m=>{ input.value=''; toast('⚠️ '+m); setTimeout(()=>alert(m),50); };
  const r=new FileReader();
  r.onerror=()=>fail('No se pudo abrir el archivo.');
  r.onload=function(e){
    try{
      if(typeof XLSX==='undefined'){ fail('No se cargó el lector de Excel (revisa tu internet y recarga la página).'); return; }
      const wb=XLSX.read(new Uint8Array(e.target.result),{type:'array'});
      const up=x=>String(x==null?'':x).toUpperCase().replace(/\s+/g,' ').trim();
      const findSheet=(exact,words)=>{
        let n=wb.SheetNames.find(x=>up(x)===exact);
        if(!n) n=wb.SheetNames.find(x=>words.every(w=>up(x).includes(w)));
        return n?wb.Sheets[n]:null;
      };
      const wsCont=findSheet('RENOVACION CONTADO OFERTA REGUL',['CONTADO']);
      if(!wsCont){ fail('No encontré la hoja de precios al contado. Hojas del archivo: '+wb.SheetNames.join(', ')); return; }
      const wsCsi=findSheet('PORTA PAGO UNICO SIN INTER',['PORTA']) || findSheet('',['SIN','INTER']);
      if(!wsCsi){ fail('No encontré la hoja de precios sin intereses (PORTA PAGO UNICO SIN INTER). Hojas: '+wb.SheetNames.join(', ')); return; }
      const toRows=ws=>XLSX.utils.sheet_to_json(ws,{header:1,defval:null});
      const headIdx=rows=>rows.findIndex(r=>r&&r.some(c=>up(c)==='MODELO'));
      const num=v=>{ if(typeof v==='number') return v; if(typeof v==='string'){ const n=parseFloat(v.replace(/[^\d.,-]/g,'').replace(',','.')); return isNaN(n)?null:n; } return null; };

      const rowsCont=toRows(wsCont), hiCont=headIdx(rowsCont);
      if(hiCont<0){ fail('En la hoja de contado no encuentro la columna MODELO.'); return; }
      const mcC=rowsCont[hiCont].findIndex(c=>up(c)==='MODELO');
      // columna "Regular" (financiamiento externo): se busca en el encabezado y en la fila de arriba
      let regCol=-1;
      for(const ri of [hiCont,hiCont-1,hiCont-2]){
        if(ri<0||!rowsCont[ri]) continue;
        const k=rowsCont[ri].findIndex((c,ci)=>ci>mcC && /REGUL/.test(up(c)));
        if(k>=0){ regCol=k; break; }
      }
      const contado={};
      for(let i=hiCont+1;i<rowsCont.length;i++){
        const rw=rowsCont[i]; if(!rw||!rw[mcC]) continue;
        const pc=num(rw[mcC+1]); if(pc==null) continue;
        const rg=regCol>=0?num(rw[regCol]):null;
        contado[String(rw[mcC]).trim()]={contado:Math.round(pc*100)/100,gama:String(rw[mcC-2]||''),regular:rg!=null?Math.round(rg*100)/100:null};
      }

      const rowsCsi=toRows(wsCsi), hiCsi=headIdx(rowsCsi);
      if(hiCsi<0){ fail('En la hoja sin intereses no encuentro la columna MODELO.'); return; }
      const mcS=rowsCsi[hiCsi].findIndex(c=>up(c)==='MODELO');
      const csi={};
      for(let i=hiCsi+1;i<rowsCsi.length;i++){
        const rw=rowsCsi[i]; if(!rw||!rw[mcS]) continue;
        const pv=num(rw[mcS+1]); if(pv!=null) csi[String(rw[mcS]).trim()]=Math.round(pv*100)/100;
      }

      const nuevos=[];
      Object.entries(contado).forEach(([modelo,cd])=>{
        const csiVal=csi[modelo]||cd.contado;
        const nl=modelo.toLowerCase();
        let br='Otros';
        if(nl.includes('iphone')||nl.includes('apple')||nl.includes('aplip')||nl.includes('apliph')||nl.includes('pkiph')||nl.includes('pk apliph')||nl.includes('pk aiph')||nl.includes('pk appl iph')) br='Apple';
        else if(nl.includes('samsung')||nl.includes('galaxy')||nl.includes('sglxy')||nl.includes('pkme sg')||nl.includes('pk sglxy')) br='Samsung';
        else if(nl.includes('xiaomi')||nl.includes('redmi')||nl.includes('poco')||nl.includes('pkme xi')||nl.includes('pk xiaomi')||nl.includes('pk xiaorn')) br='Xiaomi';
        else if(nl.includes('motorola')||nl.includes('moto')||nl.includes('pk moto')||nl.includes('pkme moto')||nl.includes('pk motedg')) br='Motorola';
        else if(nl.includes('honor')||nl.includes('pkme hon')||nl.includes('pk hon')) br='Honor';
        else if(nl.includes('huawei')) br='Huawei';
        else if(nl.includes('oppo')||nl.includes('pk oppo')) br='Oppo';
        else if(nl.includes('zte')||nl.includes('blade')||nl.includes('nubia')||nl.includes('redmagic')) br='ZTE';
        else if(nl.includes('vivo')) br='Vivo';
        const monto=csiVal*1.68;
        const c2=Math.round(monto/12);
        nuevos.push({modelo,marca:br,gama:cd.gama,contado:cd.contado,csi:csiVal,regular:cd.regular!=null?cd.regular:csiVal,cuota1:Math.round((monto-11*c2)*100)/100,cuota2_12:c2,total:Math.round(monto*100)/100});
      });

      if(!nuevos.length){ fail('Encontré las hojas pero no pude leer equipos (revisa que la columna MODELO y los precios estén en números).'); return; }
      const prevKeys=new Set(EQ.map(x=>normNombre(x.modelo)));
      const hoy=new Date();
      document.getElementById('badge').textContent=`${String(hoy.getDate()).padStart(2,'0')}/${String(hoy.getMonth()+1).padStart(2,'0')}/${hoy.getFullYear()}`;
      const nota=regCol<0?' (sin columna Regular: uso precio CSI)':'';
      if(CLOUD.on){
        toast('⏳ Guardando '+nuevos.length+' equipos en la nube...');
        api('POST','/equipos',{items:nuevos}).then(res=>{
          EQ=res.equipos; refreshAll();
          toast(`✅ Se leyeron ${nuevos.length} equipos · ${res.nuevos.length} nuevos (visibles)`+nota); setSync('ok');
        }).catch(er=>{ EQ=nuevos; refreshAll(); toast('⚠️ Leídos '+nuevos.length+' pero no se guardaron en la nube: '+er.message); });
      } else {
        const nn=nuevos.filter(x=>!prevKeys.has(normNombre(x.modelo))).length;
        EQ=nuevos; refreshAll();
        toast(`✅ Se leyeron ${nuevos.length} equipos · ${nn} nuevos (visibles) · solo en este dispositivo`+nota);
      }
      input.value='';
    }catch(err){ fail('Error al leer el archivo: '+err.message); }
  };
  r.readAsArrayBuffer(file);
}

function toast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;t.classList.add('show');
  clearTimeout(window.__tt);window.__tt=setTimeout(()=>t.classList.remove("show"),msg.length>40?5000:2500);
}


/* ===== AJUSTES (hoy se guardan en este dispositivo; la capa saveCfg/loadCfg es el único punto a cambiar para migrar a MongoDB) ===== */
const CFG_KEY='entel-cfg-v1';
const SPEECH_DEFAULT={
  introCon:'Le ofrezco el {equipo} con las siguientes condiciones:',
  introSin:'Le ofrezco el {equipo} en financiamiento:',
  inicial:{e:'📌',l:'Inicial'},
  cuota1:{e:'💳',l:'Cuota 1'},
  cuotas:{e:'📅',l:'Cuotas posteriores (11 cuotas)',s:'c/u'},
  contado:{e:'✅',l:'Precio al contado'},
  regular:{e:'',l:'Precio regular'}
};
const SP_ROWS=['inicial','cuota1','cuotas','contado','regular'];
const VIS_KEYS=['p','c','f'];
const VIS_NAME={p:'Precios',c:'Calculadora',f:'Financiables'};
let SPEECH=JSON.parse(JSON.stringify(SPEECH_DEFAULT));
const HID={p:new Set(),c:new Set(),f:new Set()};
const SKU_KEY='entel-sku-v1'; let SKUS={};
let VIS_DIRTY=false, SPEECH_DIRTY=false, CUR_TAB='p', PREV_TAB='p', CFG_SUB='ap', VQ='', VB='Todas';

function applySpeech(sp){
  if(!sp) return;
  ['introCon','introSin'].forEach(k=>{ if(typeof sp[k]==='string' && sp[k].includes('{equipo}')) SPEECH[k]=sp[k]; });
  SP_ROWS.forEach(k=>{
    const x=sp[k]; if(!x||typeof x!=='object') return;
    if(typeof x.e==='string') SPEECH[k].e=x.e;
    if(typeof x.l==='string' && x.l.trim()) SPEECH[k].l=x.l;
    if(k==='cuotas' && typeof x.s==='string') SPEECH[k].s=x.s;
  });
}
function applyHidden(h){
  if(!h) return;
  VIS_KEYS.forEach(k=>{ HID[k]=new Set(Array.isArray(h[k])?h[k]:[]); });
}
function loadCfg(){
  try{
    const o=JSON.parse(localStorage.getItem(CFG_KEY)||'null'); if(!o) return;
    applySpeech(o.speech); applyHidden(o.hidden);
  }catch(e){}
  try{ SKUS=JSON.parse(localStorage.getItem(SKU_KEY)||'{}')||{}; }catch(e){ SKUS={}; }
}
function saveCfg(){
  try{ localStorage.setItem(CFG_KEY, JSON.stringify({speech:SPEECH, hidden:{p:[...HID.p],c:[...HID.c],f:[...HID.f]}})); }
  catch(e){ toast('⚠️ No se pudo guardar en este navegador'); }
  cloudSettings();
}
loadCfg();
const vis=(e,k)=>!HID[k].has(normNombre(e.modelo));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const g=id=>document.getElementById(id);

/* ===== SPEECH: el texto y los emojis vienen de la configuración; los valores siempre se calculan por equipo ===== */
function buildSpeech(e,ad,c1,c2,tot,S){
  S=S||SPEECH;
  const pre=x=>x.e?x.e+' ':'';
  const intro=(ad>0?S.introCon:S.introSin);
  const reg=(e.regular!=null?e.regular:e.csi);
  const rows=[['inicial',fmt(ad),''],['cuota1',fmt(c1),''],['cuotas',fmt(c2),S.cuotas.s||'']];
  const foot=`${pre(S.contado)}${S.contado.l}: ${fmt(e.contado)}`;
  const foot2=`${pre(S.regular)}${S.regular.l}: ${fmt(reg)}`;
  const plain=intro.replace('{equipo}',e.modelo)+'\n\n'
    +rows.map(r=>`${pre(S[r[0]])}${S[r[0]].l}: ${r[1]}${r[2]?' '+r[2]:''}`).join('\n')
    +'\n\n'+foot+'  |  '+foot2;
  const html=esc(intro).replace('{equipo}','<strong>'+esc(e.modelo)+'</strong>')+'<br><br>'
    +rows.map(r=>`${esc(pre(S[r[0]]))}${esc(S[r[0]].l)}: <strong>${r[1]}</strong>${r[2]?' '+esc(r[2]):''}`).join('<br>')
    +'<br><br>'+esc(foot)+' &nbsp;|&nbsp; '+esc(foot2);
  return {plain,html};
}
function finCalc(e,ad){
  const capital=e.csi-ad, monto=capital*1.68, c2=Math.round(monto/12);
  return {c2, c1:Math.round(monto-11*c2), tot:ad+monto};
}

/* ===== MENÚ ☰ ===== */
function closeMenu(){ g('menu-dd').classList.remove('open'); g('menu-btn').setAttribute('aria-expanded','false'); }
function toggleMenu(ev){
  if(ev) ev.stopPropagation();
  const o=!g('menu-dd').classList.contains('open');
  g('menu-dd').classList.toggle('open',o); g('menu-btn').setAttribute('aria-expanded',String(o));
}
document.addEventListener('click',e=>{ if(!e.target.closest('.menu-wrap')) closeMenu(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeMenu(); });

/* ===== CONFIGURACIÓN ===== */
function openConfig(){ closeMenu(); if(CUR_TAB!=='s') PREV_TAB=CUR_TAB; showTab('s'); cfgSub(CFG_SUB); }
function closeConfig(){ showTab(PREV_TAB||'p'); }
function cfgSub(n){
  CFG_SUB=n;
  ['ap','sp','eq'].forEach(k=>{
    g('cfg-'+k).style.display=k===n?'block':'none';
    g('seg-'+k).setAttribute('aria-selected',String(k===n));
  });
  if(n==='sp') fillSpeechForm();
  if(n==='eq') renderVis();
}

/* -- Speech -- */
function fillSpeechForm(){
  g('spi-con').value=SPEECH.introCon; g('spi-sin').value=SPEECH.introSin;
  SP_ROWS.forEach(k=>{ g('spe-'+k).value=SPEECH[k].e; g('spl-'+k).value=SPEECH[k].l; });
  g('sps-cuotas').value=SPEECH.cuotas.s;
  previewSpeech();
}
function readSpeechForm(){
  const S=JSON.parse(JSON.stringify(SPEECH_DEFAULT)); let err='';
  S.introCon=g('spi-con').value.trim(); S.introSin=g('spi-sin').value.trim();
  if(!S.introCon.includes('{equipo}')||!S.introSin.includes('{equipo}')) err='Las dos introducciones deben incluir {equipo} (ahí se pone el nombre del equipo).';
  SP_ROWS.forEach(k=>{
    S[k].e=g('spe-'+k).value.trim(); S[k].l=g('spl-'+k).value.trim();
    if(!S[k].l && !err) err='Ninguna etiqueta puede quedar vacía.';
  });
  S.cuotas.s=g('sps-cuotas').value.trim();
  return {S,err};
}
function previewSpeech(){
  const {S,err}=readSpeechForm();
  g('sp-err').textContent=err; g('sp-save').disabled=!!err;
  const e=EQ.find(x=>x.modelo==='Apple Iphone 16 128GB 5G')||EQ[0]; if(!e) return;
  const a=finCalc(e,200), b=finCalc(e,0);
  const draft=S; if(err){ draft.introCon=draft.introCon.replace('{equipo}','')||'…'; }
  g('sp-prev-con').innerHTML=buildSpeech(e,200,a.c1,a.c2,a.tot,S).html;
  g('sp-prev-sin').innerHTML=buildSpeech(e,0,b.c1,b.c2,b.tot,S).html;
  g('lock-inicial').textContent='🔒 '+fmt(200); g('lock-cuota1').textContent='🔒 '+fmt(b.c1);
  g('lock-cuotas').textContent='🔒 '+fmt(b.c2); g('lock-contado').textContent='🔒 '+fmt(e.contado); g('lock-regular').textContent='🔒 '+fmt(e.regular!=null?e.regular:e.csi);
}
function saveSpeech(){
  const {S,err}=readSpeechForm(); if(err){ g('sp-err').textContent=err; return; }
  SPEECH=S; saveCfg(); SPEECH_DIRTY=true; toast('✅ Speech guardado');
}
function resetSpeech(){
  if(!confirm('¿Restaurar el texto original del speech?')) return;
  SPEECH=JSON.parse(JSON.stringify(SPEECH_DEFAULT)); saveCfg(); SPEECH_DIRTY=true; fillSpeechForm(); toast('Speech restaurado');
}

/* -- Equipos visibles por ventana -- */
function visList(){
  const q=VQ.toLowerCase().trim();
  return EQ.filter(e=>(VB==='Todas'||e.marca===VB)&&(!q||(e.marca+' '+e.modelo).toLowerCase().includes(q)))
           .sort((a,b)=>a.marca.localeCompare(b.marca)||a.modelo.localeCompare(b.modelo));
}
function updateVisCounts(){
  VIS_KEYS.forEach(k=>{ g('vc-'+k).textContent=EQ.filter(e=>vis(e,k)).length+'/'+EQ.length; });
}
function renderVis(){
  const sel=g('vis-brand'), marcas=['Todas',...[...new Set(EQ.map(e=>e.marca))].sort()];
  if(sel.options.length!==marcas.length){ sel.innerHTML=marcas.map(m=>`<option>${esc(m)}</option>`).join(''); }
  sel.value=VB;
  const L=visList();
  g('vis-n').textContent=L.length+' equipo'+(L.length===1?'':'s')+' con este filtro';
  g('vis-list').innerHTML=L.map(e=>{
    const n=esc(normNombre(e.modelo));
    return `<div class="vis-row"><div class="vis-name"><span class="vis-brand">${esc(e.marca)}</span>${esc(e.modelo)}</div>`
      +VIS_KEYS.map(k=>`<label class="vis-cell"><input type="checkbox" data-k="${k}" data-n="${n}" ${vis(e,k)?'checked':''} aria-label="${esc(e.modelo)} en ${VIS_NAME[k]}"></label>`).join('')+'</div>';
  }).join('')||'<div class="fin-empty"><p>No hay equipos con ese filtro.</p></div>';
  updateVisCounts();
}
function visBulk(k,show){
  const L=visList(); if(!L.length) return;
  if(!show && !confirm(`¿Ocultar ${L.length} equipo(s) en ${VIS_NAME[k]}?`)) return;
  L.forEach(e=>{ const n=normNombre(e.modelo); if(show) HID[k].delete(n); else HID[k].add(n); });
  saveCfg(); VIS_DIRTY=true; renderVis();
}
g('vis-list').addEventListener('change',ev=>{
  const c=ev.target; if(!c.matches('input[type=checkbox]')) return;
  const k=c.dataset.k, n=c.dataset.n;
  if(c.checked) HID[k].delete(n); else HID[k].add(n);
  saveCfg(); VIS_DIRTY=true; updateVisCounts();
});
let _vqT; g('vis-q').addEventListener('input',e=>{ clearTimeout(_vqT); _vqT=setTimeout(()=>{ VQ=e.target.value; renderVis(); },150); });
g('vis-brand').addEventListener('change',e=>{ VB=e.target.value; renderVis(); });
['spi-con','spi-sin','sps-cuotas',...SP_ROWS.flatMap(k=>['spe-'+k,'spl-'+k])].forEach(id=>g(id).addEventListener('input',previewSpeech));

/* ===== NUBE (MongoDB vía Netlify Functions). Si no hay conexión, todo sigue funcionando en este dispositivo ===== */
const CLOUD={on:false};
async function api(method,path,body){
  const u=window.__user; if(!u) throw new Error('Sin sesión');
  const tk=await u.getIdToken();
  const r=await fetch('/api'+path,{method,headers:{'Authorization':'Bearer '+tk,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
  let d=null; try{ d=await r.json(); }catch(e){}
  if(!r.ok) throw new Error((d&&d.error)||('Error '+r.status));
  return d;
}
function setSync(st,msg){
  const el=g('sync-st'); if(!el) return;
  el.dataset.st=st;
  el.textContent=st==='ok'?'☁️ Guardado en la nube':st==='err'?'⚠️ '+(msg||'Error al guardar en la nube'):'💾 Solo en este dispositivo';
}
let _cs, _ct;
function cloudSettings(){
  if(!CLOUD.on) return;
  clearTimeout(_cs);
  _cs=setTimeout(async()=>{
    try{ await api('PUT','/settings',{speech:SPEECH,hidden:{p:[...HID.p],c:[...HID.c],f:[...HID.f]}}); setSync('ok'); }
    catch(e){ setSync('err',e.message); toast('⚠️ No se guardó en la nube: '+e.message); }
  },500);
}
function cloudTheme(t){
  if(!CLOUD.on) return;
  clearTimeout(_ct);
  _ct=setTimeout(()=>{ api('PUT','/me',{theme:t}).then(()=>setSync('ok')).catch(e=>setSync('err',e.message)); },400);
}
function refreshAll(){
  init(); updateVisCounts();
  if(document.getElementById('fi').value) renderFinanciables();
  if(SEQ){ const n=EQ.find(x=>normNombre(x.modelo)===normNombre(SEQ.modelo)); if(n){ setEQ(n); calc(); } }
  if(CUR_TAB==='s') cfgSub(CFG_SUB);
}
window.initCloud=async function(user){
  window.__user=user;
  try{
    const d=await api('GET','/bootstrap');
    CLOUD.on=true;
    const hasCfg=!!(d.settings.speech||d.settings.hidden);
    if(d.settings.speech) applySpeech(d.settings.speech);
    if(d.settings.hidden) applyHidden(d.settings.hidden);
    if(d.theme) setTheme(d.theme,true);
    SKUS=d.skus||{}; FOTOS=d.fotos||{};
    if(d.equipos && d.equipos.length) EQ=d.equipos;
    try{ localStorage.setItem(SKU_KEY,JSON.stringify(SKUS)); localStorage.setItem(CFG_KEY, JSON.stringify({speech:SPEECH, hidden:{p:[...HID.p],c:[...HID.c],f:[...HID.f]}})); }catch(e){}
    // Primera vez con la nube vacía: sube lo que ya había en este dispositivo
    if(!hasCfg) cloudSettings();
    if(!d.theme) cloudTheme(getTheme());
    setSync('ok'); refreshAll();
  }catch(e){
    CLOUD.on=false; setSync('local');
    console.warn('Nube no disponible:',e.message);
  }
};

/* ===== FOTOS (Cloudinary): hasta 3 por equipo ===== */
function renderFotoRow(modelo){
  const row=document.getElementById('foto-row'); if(!row) return;
  const fotos=fotosOf(modelo);
  row.querySelectorAll('.foto-btn').forEach(b=>b.remove());
  for(let s=1;s<=3;s++){
    const tiene=fotos.some(f=>f.slot===s);
    const b=document.createElement('button');
    b.className='sku-edit-btn foto-btn';
    b.textContent=tiene?'🔄 Cambiar foto '+s:'📷 Agregar foto '+s;
    b.onclick=()=>{ FOTO_SLOT=s; document.getElementById('foto-file').click(); };
    row.appendChild(b);
    if(tiene){
      const d=document.createElement('button');
      d.className='sku-edit-btn foto-btn'; d.textContent='🗑 Quitar '+s;
      d.onclick=()=>fotoQuitar(s);
      row.appendChild(d);
    }
  }
}
async function fotoSubir(ev){
  const file=ev.target.files[0]; ev.target.value='';
  if(!file||!SEQ) return;
  if(!CLOUD.on){ toast('⚠️ Necesitas la conexión a la nube para subir fotos'); return; }
  if(!/^image\//.test(file.type)){ toast('⚠️ Elige una imagen (JPG, PNG o WEBP)'); return; }
  if(file.size>8*1024*1024){ toast('⚠️ La foto pesa más de 8 MB'); return; }
  const modelo=SEQ.modelo, slot=FOTO_SLOT;
  try{
    toast('⏳ Subiendo foto '+slot+'...');
    const sg=await api('POST','/foto/sign',{modelo,slot});
    const fd=new FormData();
    fd.append('file',file); fd.append('api_key',sg.apiKey); fd.append('timestamp',sg.timestamp); fd.append('signature',sg.signature);
    fd.append('folder',sg.folder); fd.append('public_id',sg.public_id); fd.append('overwrite',sg.overwrite); fd.append('invalidate',sg.invalidate);
    const r=await fetch('https://api.cloudinary.com/v1_1/'+sg.cloudName+'/image/upload',{method:'POST',body:fd});
    const d=await r.json();
    if(!r.ok) throw new Error((d.error&&d.error.message)||'Cloudinary rechazó la foto');
    await api('PUT','/foto',{modelo,slot,url:d.secure_url,public_id:d.public_id});
    const lista=fotosOf(modelo).filter(f=>f.slot!==slot).concat([{slot,url:d.secure_url}]).sort((a,b)=>a.slot-b.slot);
    FOTOS[normNombre(modelo)]={fotos:lista};
    toast('✅ Foto '+slot+' guardada'); renderList(); if(SEQ&&SEQ.modelo===modelo) setEQ(SEQ);
  }catch(e){ toast('⚠️ No se subió la foto: '+e.message); }
}
async function fotoQuitar(slot){
  if(!SEQ||!CLOUD.on||!confirm('¿Quitar la foto '+slot+' de este equipo?')) return;
  try{
    await api('PUT','/foto',{modelo:SEQ.modelo,slot,reset:true});
    FOTOS[normNombre(SEQ.modelo)]={fotos:fotosOf(SEQ.modelo).filter(f=>f.slot!==slot)};
    toast('Foto '+slot+' quitada'); renderList(); setEQ(SEQ);
  }
  catch(e){ toast('⚠️ '+e.message); }
}

/* ===== SKU editable ===== */
function skuText(e){
  const k=normNombre(e.modelo);
  if(SKUS[k] && typeof SKUS[k].texto==='string') return SKUS[k].texto;
  const p=(typeof CAT_PRODUCTS!=='undefined')?CAT_PRODUCTS.find(x=>normNombre(x.nombre)===k):null;
  return (p&&p.sku)||'';
}
function renderSku(){
  if(!SEQ) return;
  const t=skuText(SEQ).trim();
  g('seb-sku').textContent=t||'Sin SKU registrado. Usa ✏️ Editar para agregarlo.';
  g('seb-sku').classList.toggle('empty',!t);
  g('seb-sku-wrap').style.display='block';
}
function skuEdit(){
  if(!SEQ) return;
  g('sku-ta').value=skuText(SEQ);
  g('sku-view').style.display='none'; g('sku-form').style.display='block'; g('sku-ta').focus();
}
function skuCancel(){ g('sku-form').style.display='none'; g('sku-view').style.display='block'; }
async function skuSave(){
  if(!SEQ) return;
  const k=normNombre(SEQ.modelo), texto=g('sku-ta').value.trim();
  SKUS[k]={modelo:SEQ.modelo,texto};
  try{ localStorage.setItem(SKU_KEY,JSON.stringify(SKUS)); }catch(e){}
  skuCancel(); renderSku();
  if(CLOUD.on){
    try{ await api('PUT','/sku',{modelo:SEQ.modelo,texto}); toast('✅ SKU guardado en la nube'); }
    catch(e){ toast('⚠️ No se guardó en la nube: '+e.message); }
  } else toast('💾 SKU guardado solo en este dispositivo');
}
async function skuReset(){
  if(!SEQ||!confirm('¿Volver al SKU original del catálogo para este equipo?')) return;
  delete SKUS[normNombre(SEQ.modelo)];
  try{ localStorage.setItem(SKU_KEY,JSON.stringify(SKUS)); }catch(e){}
  skuCancel(); renderSku();
  if(CLOUD.on){ try{ await api('PUT','/sku',{modelo:SEQ.modelo,reset:true}); toast('SKU restaurado'); }catch(e){ toast('⚠️ '+e.message); } }
}

init();

function renderFinanciables(){
  const linea = parseFloat(document.getElementById('fi').value)||0;
  const list = document.getElementById('fin-list');
  if(!linea || linea < 100){
    list.innerHTML = '<div class="fin-empty"><div style="font-size:36px">💳</div><p>Ingresa la línea crediticia del cliente para ver los equipos disponibles.</p></div>';
    return;
  }
  // Filtrar equipos cuyo total financiado a 12 meses <= línea crediticia
  let aptos = EQ.filter(e => vis(e,'f') && e.total <= linea);
  if(IMG_FILTER_F) aptos = aptos.filter(e => hasImg(e.modelo));
  aptos = aptos.sort((a,b) => b.total - a.total);
  if(!aptos.length){
    list.innerHTML = '<div class="fin-empty"><div style="font-size:36px">😔</div><p>No hay equipos disponibles para esa línea crediticia.</p></div>';
    return;
  }
  const marca = m => {
    if(m.includes('Apple')||m.includes('iPhone')||m.includes('Iphone')) return 'IPHONE';
    if(m.includes('Samsung')) return 'SAMSUNG';
    if(m.includes('Xiaomi')||m.includes('Redmi')) return 'XIAOMI';
    if(m.includes('Motorola')||m.includes('Moto')) return 'MOTOROLA';
    if(m.includes('Honor')) return 'HONOR';
    if(m.includes('OPPO')||m.includes('Oppo')) return 'OPPO';
    if(m.includes('ZTE')) return 'ZTE';
    if(m.includes('Vivo')||m.includes('vivo')) return 'VIVO';
    return '';
  };
  list.innerHTML = `<div class="fin-count">✅ ${aptos.length} equipo${aptos.length>1?'s':''} financiable${aptos.length>1?'s':''} con S/ 0 inicial a 12 meses</div>` +
  aptos.map(e => {
    const thumbSrc = thumbFor(e.modelo);
    return `<div class="fin-card" onclick="goCalcFromFin('${e.modelo.replace(/'/g,"\'")}')">
      <img class="fin-thumb" src="${thumbSrc}" alt="" onerror="this.style.display='none'">
      <div class="fin-info">
        <div class="fin-marca">${marca(e.modelo)}</div>
        <div class="fin-nombre">${e.modelo}</div>
        <div class="fin-cuota">Cuota mensual: ${fmt(e.cuota2_12)}/mes · 12 meses</div>
      </div>
      <div class="fin-total">
        <div class="fin-total-num">${fmt(e.total)}</div>
        <div class="fin-total-lbl">total financiado</div>
      </div>
    </div>`;
  }).join('');
}

function goCalcFromFin(modelo){
  const e = EQ.find(x => x.modelo === modelo);
  if(!e) return;
  showTab('c');
  setEQ(e);
  document.getElementById('ai').value = '0';
  calc();
  setTimeout(()=>document.querySelector('#tab-c .content').scrollTo({top:0,behavior:'smooth'}),100);
}

/* ===== TEMA CLARO / OSCURO ===== */
const THEME_KEY = 'entel-theme';
function getTheme(){ try{ return localStorage.getItem(THEME_KEY)==='dark' ? 'dark' : 'light'; }catch(e){ return 'light'; } }
function setTheme(t, silent){
  t = t==='dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', t);
  try{ localStorage.setItem(THEME_KEY, t); }catch(e){}
  const m = document.getElementById('meta-theme');
  if(m) m.setAttribute('content', t==='dark' ? '#172033' : '#ffffff');
  document.querySelectorAll('.theme-opt').forEach(b => b.setAttribute('aria-checked', String(b.dataset.themeOpt===t)));
  if(!silent) cloudTheme(t);
}
setTheme(getTheme(), true);
window.addEventListener('storage', e => { if(e.key===THEME_KEY) setTheme(e.newValue, true); });
