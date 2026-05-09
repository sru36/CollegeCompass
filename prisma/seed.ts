import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const colleges = [
  {
    name: 'Indian Institute of Technology Bombay (IIT Bombay)',
    location: 'Mumbai, Maharashtra',
    fees: 230000,
    rating: 4.9,
    topCourse: 'B.Tech Computer Science',
    description: 'IIT Bombay is a public technical and research university known for its robust engineering programs and vibrant campus life.',
    placementPercentage: 96.5,
    avgPackage: '21.8 LPA',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Computer Science', fees: 230000, duration: '4 Years' },
      { name: 'B.Tech Electrical Engineering', fees: 230000, duration: '4 Years' }
    ],
    recruiters: ['Google', 'Microsoft', 'Amazon', 'Apple', 'Tower Research'],
    reviews: [
      { rating: 5, text: 'Amazing campus and unparalleled exposure.', author: 'Rahul D.' },
      { rating: 4.5, text: 'Academics are tough but totally worth it.', author: 'Sneha M.' }
    ]
  },
  {
    name: 'Indian Institute of Technology Delhi (IIT Delhi)',
    location: 'New Delhi, Delhi',
    fees: 225000,
    rating: 4.8,
    topCourse: 'B.Tech Computer Science',
    description: 'IIT Delhi offers excellent research opportunities and a strong alumni network in the heart of the capital.',
    placementPercentage: 95.0,
    avgPackage: '20.5 LPA',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Computer Science', fees: 225000, duration: '4 Years' },
      { name: 'B.Tech Mathematics and Computing', fees: 225000, duration: '4 Years' }
    ],
    recruiters: ['Jane Street', 'Microsoft', 'Uber', 'Bain & Company'],
    reviews: [
      { rating: 5, text: 'Top tier placements and startup culture.', author: 'Amit S.' }
    ]
  },
  {
    name: 'Indian Institute of Technology Madras (IIT Madras)',
    location: 'Chennai, Tamil Nadu',
    fees: 215000,
    rating: 4.9,
    topCourse: 'B.Tech Mechanical Engineering',
    description: 'Consistently ranked #1 in NIRF, IIT Madras is renowned for its lush green campus and research parks.',
    placementPercentage: 94.2,
    avgPackage: '19.8 LPA',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Mechanical Engineering', fees: 215000, duration: '4 Years' },
      { name: 'B.Tech Aerospace Engineering', fees: 215000, duration: '4 Years' }
    ],
    recruiters: ['Texas Instruments', 'Qualcomm', 'McKinsey', 'Goldman Sachs'],
    reviews: [
      { rating: 5, text: 'Great research culture and beautiful campus with deer.', author: 'Priya K.' }
    ]
  },
  {
    name: 'Indian Institute of Technology Kanpur (IIT Kanpur)',
    location: 'Kanpur, Uttar Pradesh',
    fees: 220000,
    rating: 4.7,
    topCourse: 'B.Tech Computer Science',
    description: 'IIT Kanpur boasts a massive campus and is known for its rigorous academic curriculum.',
    placementPercentage: 93.8,
    avgPackage: '19.2 LPA',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Computer Science', fees: 220000, duration: '4 Years' },
      { name: 'B.Tech Electrical Engineering', fees: 220000, duration: '4 Years' }
    ],
    recruiters: ['Intel', 'Rubrik', 'Samsung', 'JPMorgan'],
    reviews: [
      { rating: 4.5, text: 'Toughest grading but makes you industry ready.', author: 'Vikram R.' }
    ]
  },
  {
    name: 'Indian Institute of Technology Kharagpur (IIT KGP)',
    location: 'Kharagpur, West Bengal',
    fees: 210000,
    rating: 4.6,
    topCourse: 'B.Tech Computer Science',
    description: 'The oldest and largest IIT, famous for its Illumination festival and vast alumni base.',
    placementPercentage: 92.5,
    avgPackage: '18.5 LPA',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Computer Science', fees: 210000, duration: '4 Years' },
      { name: 'B.Tech Electronics', fees: 210000, duration: '4 Years' }
    ],
    recruiters: ['Barclays', 'IBM', 'Google', 'Cisco'],
    reviews: [
      { rating: 4, text: 'Huge campus, so many student societies to explore.', author: 'Ananya G.' }
    ]
  },
  {
    name: 'National Institute of Technology Trichy (NIT Trichy)',
    location: 'Tiruchirappalli, Tamil Nadu',
    fees: 180000,
    rating: 4.5,
    topCourse: 'B.Tech Computer Science',
    description: 'The top-ranked NIT in India, offering phenomenal ROI and placements.',
    placementPercentage: 91.0,
    avgPackage: '14.2 LPA',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Computer Science', fees: 180000, duration: '4 Years' },
      { name: 'B.Tech Production Engineering', fees: 180000, duration: '4 Years' }
    ],
    recruiters: ['Amazon', 'Morgan Stanley', 'L&T', 'TVS'],
    reviews: [
      { rating: 4.5, text: 'Best among NITs, excellent ROI.', author: 'Karthik N.' }
    ]
  },
  {
    name: 'Birla Institute of Technology and Science (BITS Pilani)',
    location: 'Pilani, Rajasthan',
    fees: 550000,
    rating: 4.8,
    topCourse: 'B.E. Computer Science',
    description: 'A top private university known for its 0% attendance policy and strong startup culture.',
    placementPercentage: 94.0,
    avgPackage: '19.5 LPA',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.E. Computer Science', fees: 550000, duration: '4 Years' },
      { name: 'B.E. Electronics & Instrumentation', fees: 550000, duration: '4 Years' }
    ],
    recruiters: ['Uber', 'Nutunix', 'Google', 'Postman'],
    reviews: [
      { rating: 5, text: 'Freedom to explore, great peer group.', author: 'Rohan P.' }
    ]
  },
  {
    name: 'Vellore Institute of Technology (VIT)',
    location: 'Vellore, Tamil Nadu',
    fees: 198000,
    rating: 4.2,
    topCourse: 'B.Tech Computer Science',
    description: 'Famous for its massive student intake and diverse crowd, with good placement opportunities.',
    placementPercentage: 88.5,
    avgPackage: '9.2 LPA',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Computer Science', fees: 198000, duration: '4 Years' },
      { name: 'B.Tech Information Technology', fees: 198000, duration: '4 Years' }
    ],
    recruiters: ['TCS', 'Infosys', 'Cognizant', 'Wipro', 'Microsoft'],
    reviews: [
      { rating: 4, text: 'Good placements if you maintain a high CGPA.', author: 'Snehal K.' }
    ]
  },
  {
    name: 'SRM Institute of Science and Technology',
    location: 'Chennai, Tamil Nadu',
    fees: 250000,
    rating: 4.0,
    topCourse: 'B.Tech Computer Science',
    description: 'A prominent private university in South India with a vibrant campus and decent placements.',
    placementPercentage: 85.0,
    avgPackage: '8.5 LPA',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Computer Science', fees: 250000, duration: '4 Years' },
      { name: 'B.Tech Civil Engineering', fees: 250000, duration: '4 Years' }
    ],
    recruiters: ['TCS', 'Amazon', 'Capgemini', 'Deloitte'],
    reviews: [
      { rating: 4, text: 'Great infrastructure and labs.', author: 'Arjun V.' }
    ]
  },
  {
    name: 'International Institute of Information Technology (IIIT Hyderabad)',
    location: 'Hyderabad, Telangana',
    fees: 360000,
    rating: 4.8,
    topCourse: 'B.Tech Computer Science',
    description: 'Renowned for its coding culture and research in AI/ML, offering phenomenal placements.',
    placementPercentage: 99.0,
    avgPackage: '32.0 LPA',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Computer Science', fees: 360000, duration: '4 Years' },
      { name: 'B.Tech Electronics & Comm.', fees: 360000, duration: '4 Years' }
    ],
    recruiters: ['Apple', 'Google', 'Meta', 'Tower Research'],
    reviews: [
      { rating: 5, text: 'Best coding culture in India.', author: 'Neha J.' }
    ]
  },
  {
    name: 'Manipal Institute of Technology',
    location: 'Manipal, Karnataka',
    fees: 335000,
    rating: 4.3,
    topCourse: 'B.Tech Computer Science',
    description: 'Known for its beautiful campus town, holistic development, and notable alumni.',
    placementPercentage: 87.5,
    avgPackage: '10.5 LPA',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Computer Science', fees: 335000, duration: '4 Years' },
      { name: 'B.Tech Mechanical Engineering', fees: 335000, duration: '4 Years' }
    ],
    recruiters: ['Microsoft', 'SAP', 'Philips', 'Tata Motors'],
    reviews: [
      { rating: 4.5, text: 'The college town experience is amazing.', author: 'Karan M.' }
    ]
  },
  {
    name: 'Delhi Technological University (DTU)',
    location: 'New Delhi, Delhi',
    fees: 210000,
    rating: 4.6,
    topCourse: 'B.Tech Computer Science',
    description: 'Formerly DCE, DTU offers great placements and a prime location in the capital.',
    placementPercentage: 90.0,
    avgPackage: '15.5 LPA',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Computer Science', fees: 210000, duration: '4 Years' },
      { name: 'B.Tech Software Engineering', fees: 210000, duration: '4 Years' }
    ],
    recruiters: ['Google', 'Microsoft', 'Qualcomm', 'Samsung'],
    reviews: [
      { rating: 4.5, text: 'Awesome campus and great placements for tech branches.', author: 'Divya A.' }
    ]
  },
  {
    name: 'Jadavpur University',
    location: 'Kolkata, West Bengal',
    fees: 10000,
    rating: 4.7,
    topCourse: 'B.E. Computer Science',
    description: 'Known for its almost negligible fees and stellar ROI and research output.',
    placementPercentage: 92.0,
    avgPackage: '16.0 LPA',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.E. Computer Science', fees: 10000, duration: '4 Years' },
      { name: 'B.E. Electronics', fees: 10000, duration: '4 Years' }
    ],
    recruiters: ['Amazon', 'Texas Instruments', 'PwC', 'Siemens'],
    reviews: [
      { rating: 5, text: 'Unbeatable ROI. Fees are less than a school fee.', author: 'Sourav B.' }
    ]
  },
  {
    name: 'Netaji Subhas University of Technology (NSUT)',
    location: 'New Delhi, Delhi',
    fees: 220000,
    rating: 4.5,
    topCourse: 'B.Tech Computer Science',
    description: 'Top engineering college in Delhi competing closely with DTU in placements.',
    placementPercentage: 89.5,
    avgPackage: '14.8 LPA',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Computer Science', fees: 220000, duration: '4 Years' },
      { name: 'B.Tech IT', fees: 220000, duration: '4 Years' }
    ],
    recruiters: ['Microsoft', 'Atlassian', 'Sprinklr', 'Expedia'],
    reviews: [
      { rating: 4, text: 'Very strict attendance, but placements are great.', author: 'Rishabh S.' }
    ]
  },
  {
    name: 'College of Engineering, Pune (COEP)',
    location: 'Pune, Maharashtra',
    fees: 135000,
    rating: 4.4,
    topCourse: 'B.Tech Computer Science',
    description: 'One of the oldest engineering colleges in Asia with strong industry ties in Pune.',
    placementPercentage: 88.0,
    avgPackage: '11.5 LPA',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    courses: [
      { name: 'B.Tech Computer Science', fees: 135000, duration: '4 Years' },
      { name: 'B.Tech Mechanical Engineering', fees: 135000, duration: '4 Years' }
    ],
    recruiters: ['Bajaj Auto', 'TCS', 'L&T', 'Credit Suisse'],
    reviews: [
      { rating: 4.5, text: 'Great alumni network and legacy.', author: 'Pooja D.' }
    ]
  }
]

async function main() {
  console.log('Start seeding...')
  for (const c of colleges) {
    const college = await prisma.college.create({
      data: c,
    })
    console.log(`Created college with id: ${college.id}`)
  }
  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
