// Import asset images to ensure proper Vite bundling and resolution
import serviceHome from '../assets/service_home.png';
import serviceKitchen from '../assets/service_kitchen.png';
import serviceBedroom from '../assets/service_bedroom.png';
import serviceOffice from '../assets/service_office.png';

import designer1 from '../assets/designer_1.png';
import designer2 from '../assets/designer_2.png';
import designer3 from '../assets/designer_3.png';

import inspireLiving from '../assets/inspire_living.png';
import inspireBedroom from '../assets/inspire_bedroom.png';
import inspireKitchen from '../assets/inspire_kitchen.png';
import inspireBathroom from '../assets/inspire_bathroom.png';

export const servicesData = [
  {
    id: 's1',
    name: 'Home Interior Design',
    description: 'Complete end-to-end residential designs tailored to reflect your unique lifestyle and personality.',
    image: serviceHome
  },
  {
    id: 's2',
    name: 'Modular Kitchen',
    description: 'Sleek, highly functional, and space-optimizing modular kitchen setups built with premium materials.',
    image: serviceKitchen
  },
  {
    id: 's3',
    name: 'Bedroom Design',
    description: 'Cozy, private sanctuaries crafted with soft illumination and soothing textures for restful sleep.',
    image: serviceBedroom
  },
  {
    id: 's4',
    name: 'Office Interior Design',
    description: 'Modern, ergonomic office layouts designed to stimulate focus, enhance comfort, and boost productivity.',
    image: serviceOffice
  }
];

import { allDesignersList } from './companiesData';

export const designersData = allDesignersList.slice(0, 3);

export const companiesData = [
  {
    id: 'c1',
    name: 'Livspace',
    rating: 4.9,
    startingPrice: '₹1,200 / sq.ft',
    specialty: 'Full Home Makeovers'
  },
  {
    id: 'c2',
    name: 'HomeLane',
    rating: 5.0,
    startingPrice: '₹1,000 / sq.ft',
    specialty: 'Minimalist & Japandi'
  },
  {
    id: 'c3',
    name: 'DesignCafe',
    rating: 4.8,
    startingPrice: '₹1,400 / sq.ft',
    specialty: 'Luxury Living Spaces'
  },
  {
    id: 'c4',
    name: 'Bonito Designs',
    rating: 4.7,
    startingPrice: '₹1,100 / sq.ft',
    specialty: 'Modular Kitchens & Wardrobes'
  }
];

export const inspirationsData = [
  {
    id: 'i1',
    category: 'Living Room',
    image: inspireLiving
  },
  {
    id: 'i2',
    category: 'Bedroom',
    image: inspireBedroom
  },
  {
    id: 'i3',
    category: 'Kitchen',
    image: inspireKitchen
  },
  {
    id: 'i4',
    category: 'Bathroom',
    image: inspireBathroom
  }
];
