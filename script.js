import express from 'express'

const app = express();

app.get('/',(req,res)=> {
    res.send("this is running");
})

app.get('/api/data',(req,res)=> {

    const data = [
  {
    "id": 1,
    "name": "Dr. Emily Richardson",
    "address": "123 Maple Street, Boston, MA 02108",
    "profession": "Cardiologist",
    "description": "Board-certified cardiologist with over 15 years of experience in non-invasive cardiology and patient-centered care.",
    "email": "emily.richardson@heartcare.com",
    "image": "https://randomuser.me/api/portraits/women/1.jpg"
  },
  {
    "id": 2,
    "name": "James Carter",
    "address": "456 Oak Avenue, Austin, TX 78701",
    "profession": "Software Engineer",
    "description": "Full-stack developer specializing in React, Node.js, and cloud architecture. Passionate about open-source contributions.",
    "email": "james.carter@techsolutions.com",
    "image": "https://randomuser.me/api/portraits/men/2.jpg"
  },
  {
    "id": 3,
    "name": "Prof. Linda Wu",
    "address": "789 Pine Road, Seattle, WA 98104",
    "profession": "Data Scientist",
    "description": "PhD in Machine Learning, leading AI research projects in natural language processing and predictive analytics.",
    "email": "linda.wu@datainsights.org",
    "image": "https://randomuser.me/api/portraits/women/3.jpg"
  },
  {
    "id": 4,
    "name": "Michael O'Brien",
    "address": "321 Cedar Lane, Chicago, IL 60614",
    "profession": "Architect",
    "description": "Award-winning architect focused on sustainable and eco-friendly urban designs. LEED accredited.",
    "email": "michael.obrien@greenbuild.com",
    "image": "https://randomuser.me/api/portraits/men/4.jpg"
  },
  {
    "id": 5,
    "name": "Sophia Martinez",
    "address": "654 Birch Street, Denver, CO 80202",
    "profession": "Graphic Designer",
    "description": "Creative designer with expertise in branding, illustration, and UI/UX. Adobe Certified Expert.",
    "email": "sophia.martinez@artfuldesigns.com",
    "image": "https://randomuser.me/api/portraits/women/5.jpg"
  },
  {
    "id": 6,
    "name": "Dr. Robert Chen",
    "address": "987 Elm Drive, San Francisco, CA 94105",
    "profession": "Neurologist",
    "description": "Clinical neurologist specializing in epilepsy and sleep disorders. Published researcher in neurology journals.",
    "email": "robert.chen@neurohealth.com",
    "image": "https://randomuser.me/api/portraits/men/6.jpg"
  },
  {
    "id": 7,
    "name": "Jessica Thompson",
    "address": "147 Spruce Way, Miami, FL 33131",
    "profession": "Elementary Teacher",
    "description": "Dedicated educator with a passion for early childhood literacy and inclusive classroom strategies.",
    "email": "jessica.thompson@schools.edu",
    "image": "https://randomuser.me/api/portraits/women/7.jpg"
  },
  {
    "id": 8,
    "name": "David Kim",
    "address": "258 Willow Court, Portland, OR 97205",
    "profession": "Mechanical Engineer",
    "description": "Product design engineer with 10+ years in automotive and renewable energy systems. Six Sigma Black Belt.",
    "email": "david.kim@enginnovate.com",
    "image": "https://randomuser.me/api/portraits/men/8.jpg"
  },
  {
    "id": 9,
    "name": "Sarah Johnson",
    "address": "369 Magnolia Avenue, Atlanta, GA 30303",
    "profession": "Marketing Director",
    "description": "Strategic marketer driving brand growth through digital campaigns and data-driven decision making.",
    "email": "sarah.johnson@marketpro.com",
    "image": "https://randomuser.me/api/portraits/women/9.jpg"
  },
  {
    "id": 10,
    "name": "William Zhang",
    "address": "741 Chestnut Street, New York, NY 10001",
    "profession": "Financial Analyst",
    "description": "CFA charterholder specializing in equity research and portfolio management for institutional clients.",
    "email": "william.zhang@finpartners.com",
    "image": "https://randomuser.me/api/portraits/men/10.jpg"
  },
  {
    "id": 11,
    "name": "Dr. Olivia Parker",
    "address": "852 Sycamore Road, Philadelphia, PA 19103",
    "profession": "Psychiatrist",
    "description": "Board-certified psychiatrist offering telepsychiatry and evidence-based treatment for anxiety and depression.",
    "email": "olivia.parker@mindfulhealth.com",
    "image": "https://randomuser.me/api/portraits/women/11.jpg"
  },
  {
    "id": 12,
    "name": "Daniel Lee",
    "address": "963 Beech Lane, Phoenix, AZ 85004",
    "profession": "Chef",
    "description": "Executive chef with expertise in farm-to-table cuisine and fusion cooking. Featured in Food & Wine magazine.",
    "email": "daniel.lee@culinaryarts.com",
    "image": "https://randomuser.me/api/portraits/men/12.jpg"
  },
  {
    "id": 13,
    "name": "Emma Rodriguez",
    "address": "159 Redwood Drive, Las Vegas, NV 89101",
    "profession": "Journalist",
    "description": "Investigative reporter covering politics and social justice. Winner of multiple press association awards.",
    "email": "emma.rodriguez@newstoday.com",
    "image": "https://randomuser.me/api/portraits/women/13.jpg"
  },
  {
    "id": 14,
    "name": "Christopher Brown",
    "address": "753 Hickory Street, Nashville, TN 37201",
    "profession": "Physical Therapist",
    "description": "Doctor of Physical Therapy specializing in sports rehabilitation and post-surgical recovery.",
    "email": "chris.brown@movewelltherapy.com",
    "image": "https://randomuser.me/api/portraits/men/14.jpg"
  },
  {
    "id": 15,
    "name": "Dr. Amanda Scott",
    "address": "951 Poplar Avenue, Dallas, TX 75201",
    "profession": "Pediatrician",
    "description": "Compassionate pediatrician focused on preventive care and childhood development for ages 0-18.",
    "email": "amanda.scott@kidshealth.org",
    "image": "https://randomuser.me/api/portraits/women/15.jpg"
  },
  {
    "id": 16,
    "name": "Matthew Green",
    "address": "357 Ash Court, Detroit, MI 48226",
    "profession": "Electrician",
    "description": "Licensed master electrician with 20 years of residential and commercial electrical services.",
    "email": "matthew.green@sparkelectrical.com",
    "image": "https://randomuser.me/api/portraits/men/16.jpg"
  },
  {
    "id": 17,
    "name": "Isabella White",
    "address": "486 Fir Street, Minneapolis, MN 55401",
    "profession": "Lawyer",
    "description": "Immigration attorney providing legal representation for families and asylum seekers. Fluent in Spanish.",
    "email": "isabella.white@justicelegal.com",
    "image": "https://randomuser.me/api/portraits/women/17.jpg"
  },
  {
    "id": 18,
    "name": "Andrew Clark",
    "address": "624 Magnolia Way, St. Louis, MO 63101",
    "profession": "Police Officer",
    "description": "Community-oriented officer with crisis intervention training and a commitment to public safety.",
    "email": "andrew.clark@cityprotect.gov",
    "image": "https://randomuser.me/api/portraits/men/18.jpg"
  },
  {
    "id": 19,
    "name": "Natalie Adams",
    "address": "852 Juniper Road, Orlando, FL 32801",
    "profession": "Veterinarian",
    "description": "Small animal veterinarian with advanced training in dental surgery and preventive care.",
    "email": "natalie.adams@petwellness.com",
    "image": "https://randomuser.me/api/portraits/women/19.jpg"
  },
  {
    "id": 20,
    "name": "Thomas Brooks",
    "address": "963 Spruce Street, Cleveland, OH 44114",
    "profession": "Plumber",
    "description": "Master plumber offering 24/7 emergency services and eco-friendly water conservation solutions.",
    "email": "thomas.brooks@flowplumbing.com",
    "image": "https://randomuser.me/api/portraits/men/20.jpg"
  }
];
    res.send(data);
})

const port = process.env.PORT || 3000;

app.listen(port,()=> {
    console.log(`http://localhost:${port}`);
});