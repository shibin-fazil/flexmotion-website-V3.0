import shibinPhoto from '@/assets/founders/shibin-fazil.jpeg';
import krishnachandranPhoto from '@/assets/founders/krishnachandran-r.webp';
import karthikPhoto from '@/assets/founders/karthik-jayaraj.webp';

export const contacts = [
	{ name: 'Shibin Fazil', phone: '8078006679' },
	{ name: 'Krishnachandran R', phone: '7356822552' },
];

// Every phone number above is a plain 10-digit number.
// These two helpers add the +91 country code consistently everywhere a
// number is shown or dialled — change COUNTRY_CODE here if that ever needs
// to be different.
const COUNTRY_CODE = '91';
export const formatPhone = (phone) => `+${COUNTRY_CODE} ${phone}`;
export const telHref = (phone) => `tel:+${COUNTRY_CODE}${phone}`;

export const founders = [
	{ name: 'Shibin Fazil', photo: shibinPhoto },
	{ name: 'Krishnachandran R', photo: krishnachandranPhoto },
	{ name: 'Karthik Jayaraj', photo: karthikPhoto },
];

export const ADDRESS = 'TBI, NIT Calicut, Kattangal, Kozhikode PO 673601';
export const INSTAGRAM_URL = 'https://www.instagram.com/flexmotion_robotics';
export const EMAIL = 'flexmotion.clt@gmail.com';
