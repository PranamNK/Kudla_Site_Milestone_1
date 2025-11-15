
const swiper = new Swiper(".mySwiper", {
  slidesPerView: 2,
  centeredSlides: true,
  loop: true, 
  spaceBetween: -100, 
  effect: "coverflow",
  coverflowEffect: {
    rotate: 0,       
    stretch: 0,     
    depth: 200,      
    modifier: 1,    
    slideShadows: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

const placeInfo = [
  {
    title: "St. Mary’s Island",
    location: "Malpe, Karnataka",
    mapLink: "https://www.google.com/maps?q=St.+Mary’s+Island",
    desc: "Famous for its rare hexagonal basaltic rocks and calm turquoise waters that make it one of the most stunning island experiences on the Karnataka coast. Visitors often explore its unique formations, enjoy the breezy shore, and witness a calm sunset that paints the sea golden.",
    mainImg: "https://static.wixstatic.com/media/2332e7_7a202820e7d54bc29bd2cd1116afa0b3~mv2.jpg",
    overlay1: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/f6/2d/79/img-3434-largejpg.jpg?w=1200&h=-1&s=1",
    overlay2: "https://passageenclave.wordpress.com/wp-content/uploads/2018/02/island_masthead03.jpg"
  },
  {
    title: "Kadri Manjunatha Temple",
    location: "Kadri, Mangalore",
    mapLink: "https://www.google.com/maps?q=Kadri+Manjunatha+Temple",
    desc: "An ancient temple with deep spiritual roots and unique Dravidian-style architecture located in the heart of Mangalore. Kadri Temple attracts thousands of devotees every year, making it one of the region’s most revered heritage sites.",
    mainImg: "https://mangaloretourism.in/images//tourist-places/kadri-manjunath-temple-mangalore/kadri-manjunath-temple-mangalore-tourism-opening-time-closing.jpg",
    overlay1: "https://s7ap1.scene7.com/is/image/incredibleindia/kadri-manjunatha-temple-mangalore-karnataka-2-attr-hero?qlt=82",
    overlay2: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh7zBSunhXeuxfIX5Gp7qJsQo9XgQQh3gjnBuDq26_w0cp_ndCLlvr0HsE-AXKpzRcC6iXj-OZTqXyUvFTwqwmO4IXL291QNeTGFz3rsNWNmU2Y92cn077mgIlvj4T-XKsVGleaPg/s1600/Picture+204P.jpg"
  },
  {
    title: "Bekal Fort",
    location: "Bekal, Kerala Border",
    mapLink: "https://www.google.com/maps?q=Bekal+Fort",
    desc: "The majestic Bekal Fort stands tall along the Arabian Sea, showcasing Kerala’s coastal grandeur. It’s surrounded by lush landscapes, breezy shores, and panoramic sea views that make it a photographer’s paradise.",
    mainImg: "https://www.bekaltourism.com/img/bekal-fe.jpg",
    overlay1: "https://www.bekal.com/userfiles/1521436023_img2.jpg",
    overlay2: "https://media1.thrillophilia.com/filestore/iu79udtdy63d7kkbi25r56oojnml_1552979160_bekal_fort.jpg"
  },
  {
    title: "Panambur Beach",
    location: "Mangalore, Karnataka",
    mapLink: "https://www.google.com/maps?q=Panambur+Beach",
    desc: "A very popular and well-connected beach on the Arabian Sea shore of Mangalore, famous for its golden sand, water sports (jet-ski, banana ride, parasailing), and beautiful sunsets.",
    mainImg: "https://karnatakatourism.org/wp-content/uploads/2020/06/Panambur-Beach-800x450-1.jpg",
    overlay1: "https://s3.india.com/wp-content/uploads/2024/02/Panambur-Beach.jpg",
    overlay2: "https://www.transindiatravels.com/wp-content/uploads/panambur-beach-2.jpg"
  },
  {
    title: "Kudroli Gokarnath Temple",
    location: "Kudroli, Mangalore",
    mapLink: "https://www.google.com/maps?q=Kudroli+Gokarnath+Temple",
    desc: "Also called the Gokarnanatheshwara Temple, this prominent Hindu temple in Mangalore is dedicated to Lord Shiva (in the form of Gokarnanatha). Built in the early 20th century with striking Dravidian architecture.",
    mainImg: "https://mangalurusmartcity.net/contents/799555.364437194-1188871.35258662.jpg",
    overlay1: "https://sannidhi.net/wp-content/uploads/2024/01/kudroli_gokarnanatheshwar1.png",
    overlay2: "https://mangaloretourism.in/images//tourist-places/kudroli-gokarnath-temple-gokarnanatheshwara-temple-mangalore/kudroli-gokarnath-temple-gokarnanatheshwara-temple-mangalore-tourism-opening-time-closing.jpg"
  },
  {
    title: "St. Aloysius Chapel",
    location: "Light House Hill Rd, Mangalore",
    mapLink: "https://www.google.com/maps?q=St.+Aloysius+Chapel+Mangalore",
    desc: "A stunning chapel in Mangalore known for its beautiful fresco paintings and interiors — a key attraction for art and history lovers.",
    mainImg: "https://www.joinpaperplanes.com/wp-content/uploads/2023/08/Murals-of-St-Aloysius-Chapel-%E2%80%94-Altar-1024x683.png",
    overlay1: "https://mangalurusmartcity.net/contents/6003574.01464301-565842.257791842.JPG",
    overlay2: "https://visitmangalore.in/_next/image?url=https%3A%2F%2Fapi.visitmangalore.in%2Fuploads%2FALOY_CHURCH_1_0994e273b0.jpg&w=3840&q=75"
  }
];


function showPlace(i) {
  const p = placeInfo[i % placeInfo.length];

  document.getElementById("info-title").textContent = p.title;

  const loc = document.getElementById("info-location");
  loc.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${p.location}`;
  loc.href = p.mapLink;

  document.getElementById("info-desc").textContent = p.desc;
  document.getElementById("main-img").src = p.mainImg;
  document.getElementById("overlay-img1").src = p.overlay1;
  document.getElementById("overlay-img2").src = p.overlay2;
}


showPlace(0);

document.querySelector(".swiper-button-next")
  .addEventListener("click", () => {
    setTimeout(() => showPlace(swiper.realIndex), 300);
  });

document.querySelector(".swiper-button-prev")
  .addEventListener("click", () => {
    setTimeout(() => showPlace(swiper.realIndex), 300);
  });
