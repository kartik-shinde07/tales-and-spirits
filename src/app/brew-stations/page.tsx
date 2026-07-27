'use client';

import React, { useEffect, useRef, useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

interface BrewStation {
  id: number;
  name: string;
  address: string;
  phone: string;
  hours: string;
  image: string;
  mapUrl: string;
  reverse?: boolean;
}

const brewStations: BrewStation[] = [
{
  id: 1,
  name: 'Tan Coffee Dwarka (Delhi)',
  address: 'Plot No. 23, Ground Floor, Block-C, Pocket-8,\nSector-17, Dwarka, DWARKA, South West ,\nDelhi-110075',
  phone: '+91 96676 87726',
  hours: '09:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1782987861/nvnitnogywr7z3wtzbnl.webp',
  mapUrl: 'https://maps.app.goo.gl/sa1sWzFHceDkx4tv9?g_st=aw',
  reverse: false
},
{
  id: 2,
  name: 'Tan Coffee Moti Nagar (Delhi)',
  address: 'Plot No. 29, Upper Groung Floor, Industrial Area, Najafgarh Road, Shivaji Marg, Moti Nagar, West Delhi-110015',
  phone: '+91 96678 98668',
  hours: '09:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1782970420/ge1frx8wguzy7rb0qcbq.webp',
  mapUrl: 'https://maps.app.goo.gl/ZGfsBbWm2JuyHqrh8',
  reverse: true
},
{
  id: 3,
  name: 'Tan Coffee Ahmedabad (Gujarat)',
  address: 'Jagruti House, Ground Floor, H.L. Collage Road,\nOpp. Waghbakari Tea Lounge,\nNavarangpura, Ahmedabad, Gujarat - 380009',
  phone: '+91 92173 73059',
  hours: '09:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1783434041/qirccstkqoznzd87xumd.webp',
  mapUrl: 'https://maps.app.goo.gl/KUyCZgALecMEV3286',
  reverse: false
},
{
  id: 4,
  name: 'Tan Coffee Nagpur (Maharashtra)',
  address: 'F.NO. G-2, Himalaya Meridian P.NO. 05, Shivaji Nagar Main Road, Nagpur, Maharashtra',
  phone: '+91 92173 73140',
  hours: '09:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1781875590/ijknyvkpbxs8cafyjtge.png',
  mapUrl: 'https://maps.app.goo.gl/Zai7FzKXXZDadXJA8',
  reverse: true
},
{
  id: 5,
  name: 'Tan Coffee Koramangala (Bengaluru)',
  address: '4th block, 80 feet road, koramangala, Bengaluru, 560034',
  phone: '+91 92173 73248',
  hours: '09:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1781874558/g6jyz8jtkbxa3qkc8gum.png',
  mapUrl: 'https://maps.app.goo.gl/3csPUC66sbX7vTj89',
  reverse: false
},
{
  id: 6,
  name: 'Tan Coffee Fountainhas (Goa)',
  address: 'House No. 216 C-4, Penha De France, Luis De Menezes Road, Near Govt. Primary School, Fountainhas, Salvador Do Mundo, North Goa, Goa',
  phone: '+91 92173 73275',
  hours: '08:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1781875929/mrdtf48e0ssn6ythf7a1.png',
  mapUrl: 'https://maps.app.goo.gl/TVH2ML3m2VtB3sRB6',
  reverse: true
},
{
  id: 7,
  name: 'Tan Coffee JP Nagar (Bengaluru)',
  address: '565, 9TH CROSS ROAD, 7TH MAIN ROAD,\nSARAKKI, 3RD PHASE, J.P. NAGAR,\nBENGALURU, KARNATAKA',
  phone: '+91 92173 73284',
  hours: '09:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1781874296/xfojgueoestztgmn75en.png',
  mapUrl: 'https://maps.app.goo.gl/cjsMgxJz5tEJGm467',
  reverse: false
},
{
  id: 8,
  name: 'Tan Coffee Vizag (Vishakhapatam)',
  address: 'Plot No. 15, Lawsons Bay Colony, HIG, Visakhapatnam, Andhra Pradesh 530017',
  phone: '+91 92173 73554',
  hours: '10:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1777357210/ihnaslr0ai1gdkvecf4z.png',
  mapUrl: 'https://maps.app.goo.gl/2nrq9ubSjHBreXXW9',
  reverse: true
},
{
  id: 9,
  name: 'Tan Coffee Amritsar (Punjab)',
  address: '2nd floor SEO:49, Ranjeet Avenue, D Block Market, Amritsar, Punjab',
  phone: '+91 92173 73653',
  hours: '09:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1777356917/fwls0hktby9fzer8yvbr.png',
  mapUrl: 'https://share.google/Hs31uRtuoXb0rrUxl',
  reverse: false
},
{
  id: 10,
  name: 'Tan Coffee Aligarh (Uttar Pradesh)',
  address: '3/105 LAL Diggi Choudhary Dairy Farm near Grand Bazaar Mall Koil, Aligarh, Uttar Pradesh 202001',
  phone: '+91 92173 73833',
  hours: '9:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1777356693/zipexprri8jdgcc4uptu.png',
  mapUrl: 'https://maps.app.goo.gl/zvcFq6Y6oHTXmhxB9',
  reverse: true
},
{
  id: 11,
  name: 'Tan Coffee Amolik Plaza (Faridabad)',
  address: 'SCO-7, Ground Floor, Amolik Plaza Sector 81, Faridabad',
  phone: '+91 92173 44973',
  hours: '8:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1774703257/dyuqbjbqugecejustour.png',
  mapUrl: 'https://maps.app.goo.gl/WyQQjES9YPYwo9CP6',
  reverse: false
},
{
  id: 12,
  name: 'Tan Coffee Ranchi (Jharkhand)',
  address: 'Second Floor, 201-202, Pancharatna Center, Kanke Rd, near CMPDI Complex, Ranchi, Jharkhand 834008',
  phone: '+91 92173 44972',
  hours: '8:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1773427827/fqtd7w6txcqwhfmwyxwx.png',
  mapUrl: 'https://maps.app.goo.gl/ZCqnfopbM72cpqNdA',
  reverse: true
},
{
  id: 13,
  name: 'Tan Coffee Pitampura (Delhi)',
  address: 'C1, First Floor, ChanderLok, Pitampura, Delhi-110034',
  phone: '+91 92173 44975',
  hours: '8:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1773427529/tjkc2pdd5tboaxq4yvna.png',
  mapUrl: 'https://maps.app.goo.gl/HF7hLNtUGLAEzn58A',
  reverse: false
},
{
  id: 14,
  name: 'Tan Coffee Vaishali Nagar (Jaipur)',
  address: 'Flat No.7A, Ground Floor and 7B, First floor, RSEB Colony, D-Block, Vaishali Nagar, Jaipur, Rajasthan, 302021',
  phone: '+91 92173 44971',
  hours: '8:30 am to 12:00 am',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771568988/bpiv1hvz5zpbg2h4qrxm.png',
  mapUrl: 'https://maps.app.goo.gl/segR3oJFEBKLG8Js5',
  reverse: true
},
{
  id: 15,
  name: 'Tan Coffee Shivalik (Delhi)',
  address: 'C-73, Shivalik Rd, Block C, Malviya Nagar, New Delhi, Delhi 110017',
  phone: '+91 93114 00684',
  hours: '8:30 AM to 12 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771613161/iceeunalicu1jubxku0o.png',
  mapUrl: 'https://share.google/zuzgc0brwt1zvFtyj',
  reverse: false
},
{
  id: 16,
  name: 'Tan Coffee Bhopal (Madhya Pradesh)',
  address: '67, E-2, Arera Colony, Bhopal, Madhya Pradesh 462016',
  phone: '+91 93114 00729',
  hours: '8am to 12am',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770027549/mwhfiqt6jcqliklucihy.webp',
  mapUrl: 'https://share.google/iX6GX4UsMDC2JzQTL',
  reverse: true
},
{
  id: 17,
  name: 'Tan Coffee Rajouri Garden (Delhi)',
  address: 'Property No. 38, Ground Floor, Shop No, 6 & 7, Ring Rd, Block E, Rajouri Garden, Delhi, 110027',
  phone: '+91 93113 76634',
  hours: '8:00 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771612962/lz4zomwodr3ynpfnxnmk.png',
  mapUrl: 'https://share.google/szRKLmpcz21RlqJZv',
  reverse: false
},
{
  id: 18,
  name: 'Tan Coffee Gwalior (Madhya Pradesh)',
  address: '468 Ground floor, Hargovind Puram, City Center, Gwalior, Madhya Pradesh 474004',
  phone: '+91 97739 90416',
  hours: '8 AM to 12 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771569385/afiiqkaojsd2m53nx7cr.png',
  mapUrl: 'https://maps.app.goo.gl/eExnNZehepgjVY9m8',
  reverse: true
},
{
  id: 19,
  name: 'Tan Coffee Punjabi Bagh (Delhi)',
  address: 'Shop no. 4, G.F. property, 47, North Ave, West Punjabi Bagh, Punjabi Bagh, New Delhi, Delhi, 110026',
  phone: '+91 96673 81519',
  hours: '8:00 AM to 12:30 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771569539/r5owa8lzaoladqyq88hj.png',
  mapUrl: 'https://maps.app.goo.gl/MTbtB5RWtM8iEA5KA',
  reverse: false
},
{
  id: 20,
  name: 'Tan Coffee Galleria (Gurugram)',
  address: 'SF-94, first floor, Galleria tower, DLF City phase 4, Galleria market 4, Gurugram, Haryana 122009',
  phone: '+91 96672 71395',
  hours: '9:00 AM to 11:30 PM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771613326/oe46jzy67jkh4zxeoohp.png',
  mapUrl: 'https://maps.app.goo.gl/GnbdnaZGwHNhkpJb8',
  reverse: true
},
{
  id: 21,
  name: 'Tan Coffee GK-1 (Delhi)',
  address: 'First floor, M-69, Greater Kailash-1, M Block, Greater Kailash I, Greater Kailash, New Delhi, Delhi 110048',
  phone: '+91 97739 90254',
  hours: '8 am–12 am',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770099008/zel7ylcfpxurnvsgeamk.png',
  mapUrl: 'https://maps.app.goo.gl/33sZHf7ikTdixt4R6',
  reverse: false
},
{
  id: 22,
  name: 'Tan Coffee Preet Vihar (Delhi)',
  address: 'No. 29, Community Centre, C Block, Preet Vihar, New Delhi, Delhi, 110092',
  phone: '+91 92663 43011',
  hours: '8:00 AM to 12:45 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771570670/zb6eludcoygvxmhe1r14.png',
  mapUrl: 'https://maps.app.goo.gl/CPekWdNSQhkxrqGh6',
  reverse: true
},
{
  id: 23,
  name: 'Tan Coffee Patna (Bihar)',
  address: 'H. NO. 169, New Patliputra Colony, Patliputra Colony, Patna, Bihar 800013',
  phone: '+91 90659 57111',
  hours: '10am to 12am',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770026142/oyemqh4jh6hdcruytftr.jpg',
  mapUrl: 'https://maps.app.goo.gl/18eUfy3yH3Gj7CSd7',
  reverse: false
},
{
  id: 24,
  name: 'Tan Coffee Janakpuri (Delhi)',
  address: 'Upper Ground Floor, C-2/19, C-2 Block, Janakpuri, New Delhi, Delhi, 110058',
  phone: '+91 99109 53649',
  hours: '8 am–2 am',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770022436/cs5a6bas1jljazv2yykt.jpg',
  mapUrl: 'https://maps.app.goo.gl/LLtcy4hWJx5eua497',
  reverse: true
},
{
  id: 25,
  name: 'Tan Coffee Raipur (Chhattisgarh)',
  address: 'Shop no. 24, Ground floor, Subhash stadium, OCM Chowk, Civil Lines, Raipur, Chhattisgarh 492001',
  phone: '+91 91095 40146',
  hours: '8:00 AM to 11:00 PM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771613562/tqphoyl65e3algjtb7zn.png',
  mapUrl: 'https://maps.app.goo.gl/zVapSEK6x8Hgn6Dm6',
  reverse: false
},
{
  id: 26,
  name: 'Tan Coffee Gurugram (Haryana)',
  address: 'Ground Floor, TOWER-C, Vatika Business Park Unit No, 01B & Unit No.01C, Sector 49, Gurugram, Haryana 122018',
  phone: '+91 96678 17848',
  hours: '8:00 AM to 4:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771613913/g4fu3eoqoo2dbhkdlfhy.png',
  mapUrl: 'https://maps.app.goo.gl/fFE5xrW7eRw2JQq49',
  reverse: true
},
{
  id: 27,
  name: 'Tan Coffee Hyderabad (Telangana)',
  address: 'Tan Coffee, near Hitech City Flyover, Siddhi Vinayak Nagar, Madhapur, Hyderabad, Telangana 500081',
  phone: '+91 81210 81814',
  hours: '7:30 AM to 12:00 AM',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1771613736/y6czzkmn93zbuywuuodl.png',
  mapUrl: 'https://maps.app.goo.gl/ao5U3Ks79WpwHvhe6',
  reverse: false
},
{
  id: 28,
  name: 'Tan Coffee CP (DELHI)',
  address: '35/8, H-Block, Connaught Place H-35/5, 35/6 35/7, New Delhi, Delhi 110001',
  phone: '+91 92663 60069',
  hours: '8am to 12:45am',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770021601/ypky544jbw1roblqkg8d.jpg',
  mapUrl: 'https://maps.app.goo.gl/qmkzasAYrAMH6CZRA',
  reverse: true
},
{
  id: 29,
  name: 'Tan Coffee Mohali (Punjab)',
  address: 'Ground Floor, District One, SCO no. 32, adjoining MC building, Sector 68, Sahibzada Ajit Singh Nagar, Punjab 160062',
  phone: '+91 82889 66683',
  hours: '8 am to 11:30 pm',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770021478/oqfdaydg57apxh5dqehu.jpg',
  mapUrl: 'https://maps.app.goo.gl/1Asz7EQarLLw8iJ96',
  reverse: false
},
{
  id: 30,
  name: 'Tan Coffee Faridabad (Harayana)',
  address: 'Unit No 15, Ground floor, Cbd Commercial, Suraj Kund Rd, Village Lakarpur, Sector 39, Faridabad, Haryana 121009',
  phone: '+91 92661 29996',
  hours: '8 am to 12 am',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770021299/w5gyy7iakvobbpc3zsii.jpg',
  mapUrl: 'https://maps.app.goo.gl/doQmDQaNdn9YgNjM7',
  reverse: true
},
{
  id: 31,
  name: 'Tan Coffee Jalandhar (Punjab)',
  address: '2nd Floor, 351-361L, Rainbow Rd, Model Town, Jalandhar, Punjab 144001',
  phone: '+91 98767 85122',
  hours: '10 am to 11 pm',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770021120/jwmjdweqbltoqgwzyn8b.jpg',
  mapUrl: 'https://maps.app.goo.gl/T5bd4JBUSe3FwR9n6',
  reverse: false
},
{
  id: 32,
  name: 'Tan Coffee Prashant Vihar (Delhi)',
  address: 'Block-B, Prashant Vihar, Sector 14, Rohini, New Delhi, Delhi, 110085',
  phone: '+91 98211 09817',
  hours: '8am to 1pm',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770020685/nk39ejrqtboskvizxtvu.webp',
  mapUrl: 'https://share.google/e3QsRiEbMgoJRVTKq',
  reverse: true
},
{
  id: 33,
  name: 'Tan Coffee Chandigarh (Punjab)',
  address: 'Booth no 67, 8B, 8B, Sector 8, Chandigarh, 160009',
  phone: '+91 78142 59270',
  hours: '10 am–11 pm',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770098870/rm347q4i9kl35nenjisb.jpg',
  mapUrl: 'https://share.google/9jmsoizTM3nVnDGOD',
  reverse: false
},
{
  id: 34,
  name: 'Tan Coffee Noida (UP)',
  address: 'Terrace, VSquare Plot, no.104, Hazipur, Sector 104, Noida, Uttar Pradesh 201304',
  phone: '+91 99715 36568',
  hours: '9 am–12 am',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770020276/g8j2pvesgtc0zszdbrh9.webp',
  mapUrl: 'https://maps.app.goo.gl/Ycgdp1E3xX2x98nn9',
  reverse: true
},
{
  id: 35,
  name: 'Tan Coffee Haus Khas (DELHI)',
  address: 'Shop No 8 & 9, Surya Mansion, 1, Chaudhary Dilip Singh Marg, Kaushalya Park, Padmini Enclave, Hauz Khas, New Delhi, Delhi 110016',
  phone: '+91 91666 63389',
  hours: '8 am–12 am',
  image: 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770020156/ncv8tiqngod7e8vi5qfx.webp',
  mapUrl: 'https://maps.app.goo.gl/ooQWjf7M2RpkBxQb8',
  reverse: false
}];


function BrewStationCard({ station }: {station: BrewStation;}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`flex flex-col ${station.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] rounded-2xl shadow-xl p-6 md:p-10 border border-[#F5EDDA]/20 brew-card`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(40px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease'
      }}>
      
      <img
        src={station.image}
        alt={station.name}
        className="w-full md:w-1/2 h-64 rounded-md object-cover shadow-md"
        loading="lazy" />
      
      <div className="w-full md:w-1/2 text-[#F5EDDA]">
        <h3 className="text-2xl md:text-3xl font-bold text-[#F5EDDA] mb-3 tracking-wide">{station.name}</h3>
        <div className="mb-4">
          <p className="font-medium text-lg md:text-xl whitespace-pre-line">{station.address}</p>
        </div>
        <div className="flex items-center text-sm md:text-lg space-x-2 mb-4 text-[#F5EDDA]/80">
          <svg className="w-5 h-5 text-[#F5EDDA] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.86 19.86 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 13 13 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 13 13 0 0 0 2.8.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>{station.phone}</span>
        </div>
        <p className="text-sm md:text-[1rem] text-[#F5EDDA] font-semibold tracking-wide">{station.hours}</p>
        <div className="flex space-x-4 mt-4">
          <a
            href={station.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#F5EDDA] text-[#3FBFBF] px-4 py-2 hover:text-[#2EA8A8] rounded-full text-sm font-semibold hover:bg-[#EDE5D0] transition-colors">
            
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 384 512" className="text-lg" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <path d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z" />
            </svg>
          </a>
          <button className="flex items-center gap-2 bg-[#2EA8A8] border border-[#F5EDDA] text-[#F5EDDA] px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#1A1A17]/20 transition-colors">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" className="text-lg" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <path d="M352 320c-22.608 0-43.387 7.819-59.79 20.895l-102.486-64.054a96.551 96.551 0 0 0 0-41.683l102.486-64.054C308.613 184.181 329.392 192 352 192c53.019 0 96-42.981 96-96S405.019 0 352 0s-96 42.981-96 96c0 7.158.79 14.13 2.276 20.841L155.79 180.895C139.387 167.819 118.608 160 96 160c-53.019 0-96 42.981-96 96s42.981 96 96 96c22.608 0 43.387-7.819 59.79-20.895l102.486 64.054A96.301 96.301 0 0 0 256 416c0 53.019 42.981 96 96 96s96-42.981 96-96-42.981-96-96-96z" />
            </svg>
          </button>
        </div>
      </div>
    </div>);

}

export default function BrewStationsPage() {
  return (
    <div className="font-barlow bg-[#F5EDDA] max-w-[100vw]">
      <Navigation />
      <div className="min-h-[90vh] max-w-[100vw]">
        <h2 className="text-3xl md:text-4xl mt-10 font-extrabold text-[#3FBFBF] text-center tracking-wide drop-shadow-lg">
          BREW STATIONS
        </h2>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          {brewStations.map((station) =>
          <BrewStationCard key={station.id} station={station} />
          )}
        </div>
      </div>
      <Footer />
    </div>);

}