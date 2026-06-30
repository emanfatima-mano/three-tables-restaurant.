// ===== DISH DATA =====
// Images are served live from LoremFlickr (tag-matched food photography).
const DISHES = {
  pakistan: [
    {
      name: "Chicken Biryani",
      urdu: "چکن بریانی",
      desc: "Basmati rice layered with charred chicken, caramelised onions and saffron, dum-cooked in a sealed pot.",
      price: "Rs 950",
      spice: 3,
      img: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe-500x375.jpg"
    },
    {
      name: "Beef Karahi",
      urdu: "بیف کڑاہی",
      desc: "Tomato-forward beef cooked in a wok-style karahi with green chilies, ginger and fresh coriander.",
      price: "Rs 1,450",
      spice: 4,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw-zRm4pCiS0lul6vEgFYCKtPN1Mp9rHpJ8jeHlf3XAUCvozqm5aaW_GE&s=10"
    },
    {
      name: "Seekh Kebab",
      urdu: "سیخ کباب",
      desc: "Hand-minced beef skewers, charcoal-grilled with roasted cumin and a squeeze of lime.",
      price: "Rs 750",
      spice: 2,
      img:"https://i.ytimg.com/vi/7O_Uza9jzko/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDduNxzZ-s1bVyR4AuAEELtCWt2HQ"
    },
    {
      name: "Chapli Kebab",
      urdu: "چپلی کباب",
      desc: "Peshawari-style flat patties of minced beef, tomato and pomegranate seed, pan-fried in beef fat.",
      price: "Rs 800",
      spice: 3,
      img:"https://humenglish341f88e60e.blob.core.windows.net/humenglish/masala_tv/uploads/2015/07/peshawari-chapli-kabab-recipe.jpeg"
    },
    {
      name: "Nihari",
      urdu: "نہاری",
      desc: "Slow-braised shank stew, simmered overnight with bone marrow and a hand-toasted spice blend.",
      price: "Rs 1,100",
      spice: 3,
      img:"https://i.pinimg.com/236x/12/ef/ec/12efec5298b209bb881a5b8a687ea4da.jpg"
    },
    {
      name: "Haleem",
      urdu: "حلیم",
      desc: "Wheat, lentils and shredded meat pounded to a silken porridge, finished with crisp fried onion.",
      price: "Rs 700",
      spice: 2,
      img: "https://i.pinimg.com/736x/93/55/15/935515c64ee57be64161b1eb15f75943.jpg"
    }
  ],

  china: [
    {
      name: "Kung Pao Chicken",
      urdu: "宫保鸡丁",
      desc: "Wok-tossed chicken with roasted peanuts, dried chilies and Sichuan peppercorn in a sweet-tangy glaze.",
      price: "Rs 1,250",
      spice: 4,
      img: "https://i.pinimg.com/236x/66/73/bf/6673bfb5d4a0d11120ee316d4ea7a16b.jpg"
    },
    {
      name: "Sweet & Sour Pork",
      urdu: "咕噜肉",
      desc: "Crisp-fried pork chunks tossed with pineapple, bell pepper and a glossy tamarind-tomato glaze.",
      price: "Rs 1,300",
      spice: 1,
      img: "https://i.pinimg.com/1200x/3e/24/0b/3e240b5d07697dcb3c76857728bca4ae.jpg"
    },
    {
      name: "Chow Mein",
      urdu: "炒面",
      desc: "Hand-pulled noodles flash-fried with cabbage, carrot and scallion in dark soy and sesame oil.",
      price: "Rs 950",
      spice: 1,
      img: "https://i.pinimg.com/736x/c3/b9/6e/c3b96e6211bf3d5e671a768d558bd85a.jpg"
    },
    {
      name: "Steamed Dim Sum",
      urdu: "点心",
      desc: "A bamboo basket of prawn and chicken dumplings, steamed and served with black vinegar.",
      price: "Rs 1,050",
      spice: 0,
      img: "https://i.pinimg.com/736x/5c/9c/91/5c9c917bd53ef7314fb94b3d5793786e.jpg"
    },
    {
      name: "Peking Duck",
      urdu: "北京烤鸭",
      desc: "Lacquer-skinned roast duck, carved tableside, rolled in thin pancakes with scallion and hoisin.",
      price: "Rs 2,400",
      spice: 0,
      img: "https://i.pinimg.com/736x/19/0d/0a/190d0a00a444ec6b156a6abef74ab142.jpg"
    },
    {
      name: "Hot & Sour Soup",
      urdu: "酸辣汤",
      desc: "A peppery broth of tofu, bamboo shoot and egg ribbon, sharpened with black vinegar.",
      price: "Rs 600",
      spice: 3,
      img: "https://i.pinimg.com/1200x/ac/7f/77/ac7f77edf59fc3ea12f8de7c67bcc5dd.jpg"
    }
  ],

  italy: [
    {
      name: "Margherita Pizza",
      urdu: "Pizza Margherita",
      desc: "San Marzano tomato, fior di latte and basil, blistered in a wood-fired oven at 450°C.",
      price: "Rs 1,400",
      spice: 0,
      img: "https://i.pinimg.com/1200x/87/d3/dc/87d3dc0225d21869daf72e1f9a198ba4.jpg"
    },
    {
      name: "Spaghetti Carbonara",
      urdu: "Spaghetti alla Carbonara",
      desc: "Guanciale, egg yolk, pecorino and cracked black pepper emulsified off the heat — no cream, ever.",
      price: "Rs 1,350",
      spice: 0,
      img: "https://i.pinimg.com/736x/29/77/94/297794aa9fb58ef321d2af24c3163761.jpg"
    },
    {
      name: "Mushroom Risotto",
      urdu: "Risotto ai Funghi",
      desc: "Carnaroli rice stirred low and slow with porcini, white wine and aged parmesan.",
      price: "Rs 1,500",
      spice: 0,
      img: "https://i.pinimg.com/1200x/a6/e3/ab/a6e3abe4fbfb333491d2225ec187a3e5.jpg"
    },
    {
      name: "Beef Lasagna",
      urdu: "Lasagna alla Bolognese",
      desc: "Twelve-hour beef ragù layered between fresh pasta sheets and béchamel, baked until golden.",
      price: "Rs 1,600",
      spice: 0,
      img: "https://i.pinimg.com/736x/18/33/d6/1833d62be5f43da78a3de45f7951083b.jpg"
    },
    {
      name: "Tiramisu",
      urdu: "Tiramisù",
      desc: "Espresso-soaked savoiardi layered with mascarpone cream, dusted with cocoa.",
      price: "Rs 750",
      spice: 0,
      img: "https://i.pinimg.com/736x/e8/6a/20/e86a201cdef0e26262e27420d4861b17.jpg"
    },
    {
      name: "Bruschetta al Pomodoro",
      urdu: "Bruschetta",
      desc: "Charred sourdough rubbed with garlic, piled with vine tomato, basil and olive oil.",
      price: "Rs 650",
      spice: 0,
      img: "https://i.pinimg.com/736x/cd/13/38/cd133874fc6ea66c2f3ca729feaac1bf.jpg"
    }
  ]
};
