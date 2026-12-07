import cateringImg from '../assets/Image/wedcatering.jpg';
import sweetsImg from '../assets/Image/wedsweet.png';
import catimg1 from '../assets/Image/catimg1.png';
import bakimg1 from '../assets/Image/bakimg1.png';

const cateringPackages = [
  {
    name: 'Wedding Veg Feast',
    price: '₹ 250 per plate',
    items: [
      'Welcome drink and Payasam',
      'Sambar, Rasam, Kootu and Poriyal',
      'Avial, Appalam and Pickle',
      'Rice, Curd Rice and Variety Rice',
      'Ice cream or Sweet',
    ],
  },
  {
    name: 'Premium Grand Feast',
    price: '₹ 450 per plate',
    items: [
      'Welcome drink, Snacks and Starters',
      'Live Dosa and Parotta counter',
      'Biryani with Raita',
      'Full Banana Leaf Meals',
      'Two Sweets, Ice cream and Paan',
    ],
  },
];

const sweetsPackages = [
  {
    name: 'Wedding Sweet Box',
    price: '₹ 150 per box',
    items: [
      'Mysore Pak, Laddu and Jangiri',
      'Paruppu Thengai',
      'Murukku and Mixture',
    ],
  },
  {
    name: 'Grand Sweet Hamper',
    price: '₹ 350 per box',
    items: [
      'Ghee Mysore Pak, Badusha and Halwa',
      'Kaju Katli and Adhirasam',
      'Plum Cake and Cookies',
      'Gift packing with ribbon',
    ],
  },
];

export const servicesData = {
  catering: {
    serviceTitle: 'Wedding Catering Services',
    serviceImage: cateringImg,
    serviceInfo:
      'We cook fresh wedding meals for 100 to 2000 guests and serve them on banana leaf with our own trained staff.',
    shops: [
      {
        id: 'cat1',
        name: 'Sri Meenakshi Catering Services',
        image: catimg1,
        owner: 'Murugan S',
        phone: '98430 11201',
        area: 'Anna Nagar',
        location: 'Madurai',
        rating: '4.8',
        about:
          'Serving Madurai weddings for over 20 years with traditional vegetarian meals. Our cooks prepare every dish fresh at the wedding hall.',
        packages: cateringPackages,
      },
      {
        id: 'cat2',
        name: 'Madurai Royal Feast Caterers',
        image: catimg1,
        owner: 'Karthikeyan R',
        phone: '98430 22302',
        area: 'KK Nagar',
        location: 'Madurai',
        rating: '4.7',
        about:
          'Known for big wedding feasts with live counters and quick service. We handle both small functions and large receptions.',
        packages: cateringPackages,
      },
      {
        id: 'cat3',
        name: 'Pandian Virundhu Catering',
        image: catimg1,
        owner: 'Pandian M',
        phone: '98430 33403',
        area: 'Simmakkal',
        location: 'Madurai',
        rating: '4.6',
        about:
          'Family run catering team famous for authentic Pandian style virundhu. Meals are served hot on banana leaf with trained staff.',
        packages: cateringPackages,
      },
      {
        id: 'cat4',
        name: 'Annapoorna Wedding Catering',
        image: catimg1,
        owner: 'Lakshmi Narayanan',
        phone: '98430 44504',
        area: 'Thirunagar',
        location: 'Madurai',
        rating: '4.5',
        about:
          'We specialise in simple and tasty temple style wedding meals. Clean kitchen, fresh ingredients and on time service.',
        packages: cateringPackages,
      },
      {
        id: 'cat5',
        name: 'Sree Kalyana Samayal',
        image: catimg1,
        owner: 'Venkatesh K',
        phone: '98430 55605',
        area: 'Goripalayam',
        location: 'Madurai',
        rating: '4.9',
        about:
          'One of the most booked caterers in the city for muhurtham meals. Our team takes care of cooking, serving and cleaning.',
        packages: cateringPackages,
      },
      {
        id: 'cat6',
        name: 'Thanjai Traditional Catering',
        image: catimg1,
        owner: 'Selvam A',
        phone: '98430 66706',
        area: 'Tallakulam',
        location: 'Madurai',
        rating: '4.4',
        about:
          'Our cooks follow old Thanjavur recipes for every wedding menu. We also arrange tiffin for early morning muhurtham.',
        packages: cateringPackages,
      },
      {
        id: 'cat7',
        name: 'Vaigai Banquet Caterers',
        image: catimg1,
        owner: 'Ramesh Kumar',
        phone: '98430 77807',
        area: 'Vilangudi',
        location: 'Madurai',
        rating: '4.6',
        about:
          'Complete banquet catering for engagement, wedding and reception. Veg and non veg menus are prepared in separate kitchens.',
        packages: cateringPackages,
      },
      {
        id: 'cat8',
        name: 'Kovil Prasadam Catering',
        image: catimg1,
        owner: 'Subramani P',
        phone: '98430 88908',
        area: 'Pasumalai',
        location: 'Madurai',
        rating: '4.3',
        about:
          'Budget friendly wedding catering with prasadam style cooking. Best choice for small and medium sized family functions.',
        packages: cateringPackages,
      },
      {
        id: 'cat9',
        name: 'Chettinad Spice Caterers',
        image: catimg1,
        owner: 'Meenakshi Sundaram',
        phone: '98430 99109',
        area: 'Mahal Road',
        location: 'Madurai',
        rating: '4.7',
        about:
          'Famous for Chettinad veg and non veg dishes with rich spice flavour. We also provide live biryani and parotta counters.',
        packages: cateringPackages,
      },
      {
        id: 'cat10',
        name: 'Sri Rajam Wedding Kitchen',
        image: catimg1,
        owner: 'Gopalakrishnan T',
        phone: '98430 10210',
        area: 'Sellur',
        location: 'Madurai',
        rating: '4.2',
        about:
          'Wedding kitchen service with fresh home style cooking. We supply cooks, servers and all vessels for the function.',
        packages: cateringPackages,
      },
    ],
  },

  'bakery-sweets': {
    serviceTitle: 'Wedding Sweets & Bakery',
    serviceImage: sweetsImg,
    serviceInfo:
      'We make fresh sweets, savouries and cakes for weddings and pack them as boxes for guests and return gifts.',
    shops: [
      {
        id: 'swt1',
        name: 'Sri Krishna Sweets & Bakery',
        image: bakimg1,
        owner: 'Balaji R',
        phone: '97890 11211',
        area: 'Town Hall Road',
        location: 'Madurai',
        rating: '4.8',
        about:
          'Fresh sweets and savouries made daily for wedding gifts and guests. We pack boxes with your name and function date.',
        packages: sweetsPackages,
      },
      {
        id: 'swt2',
        name: 'Madurai Ghee Mysore Pak House',
        image: bakimg1,
        owner: 'Anand V',
        phone: '97890 22322',
        area: 'Simmakkal',
        location: 'Madurai',
        rating: '4.7',
        about:
          'Our Ghee Mysore Pak and Badusha are the most ordered wedding sweets. Bulk orders are ready on time for the function.',
        packages: sweetsPackages,
      },
      {
        id: 'swt3',
        name: 'Meenakshi Bakery & Cakes',
        image: bakimg1,
        owner: 'Jothi Lakshmi',
        phone: '97890 33433',
        area: 'Anna Nagar',
        location: 'Madurai',
        rating: '4.5',
        about:
          'Wedding cakes, cookies and plum cakes baked fresh on order. We also make eggless cakes for temple functions.',
        packages: sweetsPackages,
      },
      {
        id: 'swt4',
        name: 'Paruppu Thengai Sweet Stall',
        image: bakimg1,
        owner: 'Dhanapal S',
        phone: '97890 44544',
        area: 'Thirupparankundram',
        location: 'Madurai',
        rating: '4.6',
        about:
          'Traditional sweets like Paruppu Thengai and Adhirasam made in pure ghee. Perfect for seer varisai and return gifts.',
        packages: sweetsPackages,
      },
      {
        id: 'swt5',
        name: 'Sweet Kalyanam Bakers',
        image: bakimg1,
        owner: 'Saravanan M',
        phone: '97890 55655',
        area: 'KK Nagar',
        location: 'Madurai',
        rating: '4.4',
        about:
          'Custom sweet boxes and hampers for weddings and engagements. Pack design and sweet items can be chosen by you.',
        packages: sweetsPackages,
      },
    ],
  },
};