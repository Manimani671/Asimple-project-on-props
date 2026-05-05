const products = [
{
id:1,
quantity:10,
stockavailability:true,
image:"https://images.hindustantimes.com/auto/img/2021/12/08/1600x900/Yamaha_R15_V4_3_1638970701543_1638970712435.jpeg",
name:"Yamaha R15 V4",
category:"sports",
company:"Yamaha",
price:185000,
manufacturing_date:"2024-01-15",
mileage:"40 kmpl",
engine_cc:155,
description:"Lightweight sports bike with aggressive design and excellent handling for city and highway riding."
},

{
id:2,
stockavailability:true,
quantity:32,
image:"https://www.cycleworld.com/resizer/XzIvghT58AomG4yv9r5RhoAG6cM=/1422x1066/filters:focal(NaNxNaN:NaNxNaN)/cloudfront-us-east-1.images.arcpublishing.com/octane/ZUORCBZTFJCFNCNXGJXYVSL73Q.jpg",
name:"KTM RC 390",
category:"sports",
company:"KTM",
price:315000,
manufacturing_date:"2024-02-10",
mileage:"28 kmpl",
engine_cc:373,
description:"High performance track inspired sports motorcycle with strong acceleration and advanced electronics."
},

{
id:3,
stockavailability:true,
quantity:430,
image:"https://cdn.bikedekho.com/processedimages/tvs/tvs-akula-310/source/tvs-akula-31066e8234da949d.jpg",
name:"TVS Apache RR310",
category:"sports",
company:"TVS",
price:275000,
manufacturing_date:"2023-09-12",
mileage:"34 kmpl",
engine_cc:312,
description:"Premium sports bike with aerodynamic design, quick acceleration and modern digital features."
},

{
id:4,
stockavailability:true,
quantity:240,
image:"https://ultimatemotorcycling.com/wp-content/uploads/2019/10/2019-suzuki-gixxer-sf-250-motogp-edition-unveiled-2-768x512.jpg",
name:"Suzuki Gixxer SF 250",
category:"sports",
company:"Suzuki",
price:210000,
manufacturing_date:"2023-10-05",
mileage:"38 kmpl",
engine_cc:249,
description:"Comfortable fully faired sports bike known for smooth engine performance and refined riding experience."
},

{
id:5,
quantity:0,
stockavailability:false,
image:"http://images.autocarbazar.com/images/media/630X334/kawasaki-ninja-300.jpg",
name:"Kawasaki Ninja 300",
category:"sports",
company:"Kawasaki",
price:350000,
manufacturing_date:"2023-07-15",
mileage:"30 kmpl",
engine_cc:296,
description:"Entry level superbike with twin cylinder engine delivering smooth power and sporty styling."
},

{
id:6,
quantity:1000,
stockavailability:true,
image:"https://paultan.org/image/2019/06/2019-Ducati-Panigale-V4-R-11-1200x799.jpg",
name:"Ducati Panigale V4",
category:"superbike",
company:"Ducati",
price:2700000,
manufacturing_date:"2023-06-12",
mileage:"15 kmpl",
engine_cc:1103,
description:"High end Italian superbike designed for racing performance with extremely powerful V4 engine."
},

{
id:7,
quantity:410,
stockavailability:true,
image:"https://paultan.org/image/2019/06/2019-Ducati-Panigale-V4-R-11-1200x799.jpg",
name:"BMW S1000RR",
category:"superbike",
company:"BMW",
price:2100000,
manufacturing_date:"2024-03-08",
mileage:"17 kmpl",
engine_cc:999,
description:"Iconic German superbike known for advanced electronics, speed and aerodynamic design."
},

{
id:8,
quantity:170,
stockavailability:true,
image:"https://tse2.mm.bing.net/th/id/OIP.rE4yWIE1s-Ua9HJQ5lgBYAHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
name:"Kawasaki Ninja H2",
category:"superbike",
company:"Kawasaki",
price:3500000,
manufacturing_date:"2023-05-18",
mileage:"12 kmpl",
engine_cc:998,
description:"Supercharged hypersport motorcycle delivering extreme power and futuristic design."
},

{
id:9,
quantity:0,
stockavailability:false,
image:"https://cdn.bikedekho.com/processedimages/suzuki/hayabusa/source/hayabusa68a805437c2b1.jpg?imwidth=400&impolicy=resize",
name:"Suzuki Hayabusa",
category:"superbike",
company:"Suzuki",
price:1700000,
manufacturing_date:"2023-06-06",
mileage:"18 kmpl",
engine_cc:1340,
description:"Legendary high speed superbike famous for its powerful engine and smooth touring capability."
},

{
id:10,
quantity:1,
stockavailability:true,
image:"https://cdn.motor1.com/images/mgl/wOBxN/s3/aprilia-tuono-v4-x-left-side.webp",
name:"Aprilia RSV4",
category:"superbike",
company:"Aprilia",
price:2300000,
manufacturing_date:"2024-03-11",
mileage:"16 kmpl",
engine_cc:1099,
description:"Track focused superbike delivering exceptional speed, stability and racing performance."
},

{
id:11,
quantity:0,
stockavailability:false,
image:"https://cdn.bikedekho.com/processedimages/ktm/2023-200-duke/source/2023-200-duke66fea6b410ee9.jpg",
name:"KTM Duke 200",
category:"naked",
company:"KTM",
price:195000,
manufacturing_date:"2023-10-12",
mileage:"35 kmpl",
engine_cc:199,
description:"Popular naked street bike with aggressive styling and strong performance for daily riders."
},

{
id:12,
quantity:7,
stockavailability:true,
image:"https://bikeadvice.in/wp-content/uploads/2018/10/MT15-yamaha-pic-blue-696x385.jpg",
name:"Yamaha MT 15",
category:"naked",
company:"Yamaha",
price:170000,
manufacturing_date:"2023-11-11",
mileage:"45 kmpl",
engine_cc:155,
description:"Compact naked street fighter bike with sharp design and excellent fuel efficiency."
},

{
id:13,
quantity:140,
stockavailability:true,
image:"https://cdn.bikedekho.com/processedimages/bajaj/pulsar-n250/source/pulsar-n25068d2367605481.jpg?imwidth=420&impolicy=resize",
name:"Bajaj Pulsar N250",
category:"naked",
company:"Bajaj",
price:150000,
manufacturing_date:"2024-01-12",
mileage:"40 kmpl",
engine_cc:249,
description:"Powerful street bike offering comfortable riding posture and strong mid range performance."
},

{
id:14,
stockavailability:false,
image:"https://cdn.bikedekho.com/processedimages/tvs/2025-apache-rtr-200-4v/640X309/2025-apache-rtr-200-4v68bebbf83bddf.jpg",
name:"TVS Apache RTR 200",
category:"naked",
company:"TVS",
price:145000,
manufacturing_date:"2023-11-05",
mileage:"42 kmpl",
engine_cc:197,
description:"Sporty naked bike known for sharp handling, ride modes and responsive throttle.",
quantity:0
},

{
id:15,
quantity:100,
stockavailability:true,
image:"https://www.carbiketrend.com/wp-content/uploads/2020/08/Honda-hornet-2.0-1068x708.jpg",
name:"Honda Hornet 2.0",
category:"naked",
company:"Honda",
price:140000,
manufacturing_date:"2024-02-17",
mileage:"45 kmpl",
engine_cc:184,
description:"Stylish naked commuter bike delivering balanced performance and reliability."
},

{
id:16,
stockavailability:false,
quantity:0,
image:"https://c.ndtvimg.com/2021-09/c5m0hekc_revolt-rv-400-new-colour-option_625x300_14_September_21.jpg",
name:"Revolt RV400",
category:"electric",
company:"Revolt",
price:135000,
manufacturing_date:"2024-01-10",
mileage:"150 km/charge",
engine_cc:"electric",
description:"Smart electric motorcycle with silent riding experience and mobile connectivity features."
},

{
id:17,
quantity:17,
stockavailability:true,
image:"https://images.jansatta.com/2022/11/Ultraviolette-F77.jpg",
name:"Ultraviolette F77",
category:"electric",
company:"Ultraviolette",
price:380000,
manufacturing_date:"2024-02-14",
mileage:"307 km/charge",
engine_cc:"electric",
description:"High performance electric sports bike with long range battery and futuristic design."
},

{
id:18,
quantity:6,
stockavailability:true,
image:"https://bikeadvice.in/wp-content/uploads/2022/01/Tork-Kratos-R-Black-Electric-Bike.jpg",
name:"Tork Kratos R",
category:"electric",
company:"Tork Motors",
price:170000,
manufacturing_date:"2023-12-20",
mileage:"180 km/charge",
engine_cc:"electric",
description:"Electric street bike designed for daily commuting with quick acceleration and smart features."
},

{
id:19,
stockavailability:true,
quantity:10,
image:"https://images.financialexpressdigital.com/2022/07/Oben-Rorr-price.jpg?w=1024",
name:"Oben Rorr",
category:"electric",
company:"Oben",
price:150000,
manufacturing_date:"2024-03-01",
mileage:"200 km/charge",
engine_cc:"electric",
description:"Modern electric motorcycle offering long range battery and stylish urban design."
},

{
id:20,
stockavailability:true,
quantity:148,
image:"https://evtechnews.in/wp-content/uploads/2022/09/HOP-Electric-Mobility-launches-the-game-changer-electric-motorcycle-HOP-OXO-1-768x836.jpg",
name:"Hop OXO",
category:"electric",
company:"Hop Electric",
price:160000,
manufacturing_date:"2023-11-08",
mileage:"150 km/charge",
engine_cc:"electric",
description:"Electric commuter bike designed for eco friendly city transportation."
}
]


export default products;
