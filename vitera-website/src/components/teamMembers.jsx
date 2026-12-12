import React, { useState } from 'react';
import './TeamMembers.css';

const teams = [
  {
    id: 'panel-team',
    title: 'Panel Team',
    members: [
      {
        name: 'Prashant Kaundal',
        role: 'President',
        img: '/images/Our Team/Panel/prashant.webp',
        linkedin: 'https://wa.me/+919317104238'
      },
      {
        name: 'Anoushka Bakshi',
        role: 'Vice-President',
        img: '/images/Our Team/Panel/anoushka.jpg',
        linkedin: '#'
      },
      {
        name: 'Amishi Arora',
        role: 'Chairperson',
        img: '/images/Our Team/Panel/amishi.jpg',
        linkedin: 'https://www.instagram.com/amishi_._?igsh=aGZia2M4eG1rY3Fy'
      },
      {
        name: 'Deeksha Bhojwani',
        role: 'General Secretary',
        img: '/images/Our Team/Panel/deeksha.jpg',
        linkedin: 'https://www.linkedin.com/in/deekshabhojwani'
      },
      {
        name: 'Shamim Uz Zaman',
        role: 'Joint Secretary',
        img: '/images/Our Team/Panel/shamim.jpeg',
        linkedin: 'https://www.linkedin.com/in/shamim-uz-zaman-88788531a'
      },
      {
        name: 'Swagatika Priyadarshini Sahoo',
        role: 'Student Coordinator',
        img: '/images/Our Team/Event Mgmt Team/swagatika.jpg',
        linkedin: 'https://www.linkedin.com/in/swagatika-priyadarshini-sahoo-412a1237a'
      },
    ],
  },
  {
    id: 'tech-team',
    title: 'Technical Team',
    members: [
      {
        name: 'Saksham Jaiswal',
        role: 'Technical Lead',
        img: '/images/Our Team/Tech Team/saksham.png',
        linkedin: 'https://www.linkedin.com/in/saksham-jaiswal-57022626b/'
      },
      {
        name: 'Jaiyansh Dhaulakhandi',
        role: 'Co-Lead',
        img: '/images/Our Team/Tech Team/jaiyansh-dhaulakhandi.jpg',
        linkedin: '#'
      },
      {
        name: 'Amogh Patel',
        role: 'Technical Co-Lead',
        img: '/images/Our Team/Tech Team/amogh.jpg',
        linkedin: 'https://www.linkedin.com/in/amogh-patel-42a261307'
      },
      {
        name: 'Yash Kumar Suman',
        role: 'Core Member',
        img: '/images/Our Team/Tech Team/yash-suman.png',
        linkedin: '#'
      },
      {
        name: 'Aman Kumar Gupta',
        role: 'Core Member',
        img: '/images/Our Team/Tech Team/aman-gupta.jpg',
        linkedin: '#'
      },
      {
        name: 'Abhinav Mishra',
        role: 'Core Member',
        img: '/images/Our Team/Tech Team/abhinav-mishra.jpg',
        linkedin: '#'
      },
      {
        name: 'Anindita Pattanayak',
        role: 'Core Member',
        img: '/images/Our Team/Tech Team/Anindita.jpg',
        linkedin: 'https://www.linkedin.com/in/anindita-pattanayak-204987382/'
      },
      {
        name: 'Gaurav Tiwari',
        role: 'Core Member',
        img: '/images/Our Team/Tech Team/gaurav-tiwari.jpg',
        linkedin: '#'
      },
      {
        name: 'Ashutosh Pratap Singh',
        role: 'Core Member',
        img: '/images/Our Team/Tech Team/ashutosh-singh.jpg',
        linkedin: '#'
      },
      {
        name: 'Anvesha Srivastava',
        role: 'Core Member',
        img: '/images/Our Team/Tech Team/anvesha.jpg',
        linkedin: 'https://www.linkedin.com/in/anveshasrivastava'
      },
    ],
  },
  {
    id: 'pr-outreach-team',
    title: 'PR & Outreach Team',
    members: [
      {
        name: 'Sanjam Lakhani',
        role: 'Lead',
        img: '/images/Our Team/PR & Outreach Team/Sanjam.jpeg',
        linkedin: 'https://www.linkedin.com/in/sanjam-lakhani-87ab39354?utm_source=share_via&utm_content=profile&utm_medium=member_ios'
      },
      {
        name: 'Shreyash Shadhian',
        role: 'Co-Lead',
        img: '/images/Our Team/PR & Outreach Team/shreyash.jpg',
        linkedin: 'https://www.linkedin.com/in/shreyash-shadhian-09a263328/'
      },
      {
        name: 'Bhupendra Mewara',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/bhupendra-mewara.jpg',
        linkedin: '#'
      },
      {
        name: 'Rajat Raj Agrawal',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/rajat-agrawal.jpg',
        linkedin: '#'
      },
      {
        name: 'Vethra M',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/vethra.jpg',
        linkedin: 'https://www.linkedin.com/in/vethra-m-695514383'
      },
      {
        name: 'Tejal Sharma',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/tejal-sharma.jpg',
        linkedin: '#'
      },
      {
        name: 'Shreya',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/shreya.jpg',
        linkedin: '#'
      },
      {
        name: 'Riddhi Garg',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/riddhi.jpg',
        linkedin: 'https://www.linkedin.com/in/riddhi-garg-997834257'
      },
      {
        name: 'Himanshu Saurabh',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/himanshu-saurabh.png',
        linkedin: '#'
      },
      {
        name: 'Samiksha Bhagat',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/samiksha-bhagat.jpg',
        linkedin: '#'
      },
      {
        name: 'Bhramari Budhalakoti',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/bhramari-budhalakoti.png',
        linkedin: '#'
      },
      {
        name: 'Ravi Kumar',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/ravi-kumar.png',
        linkedin: '#'
      },
      {
        name: 'Gatik Kharbanda',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/gatik-kharbanda.jpg',
        linkedin: '#'
      },
      {
        name: 'Harshit Manshani',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/harshit-manshani.jpg',
        linkedin: '#'
      },
      {
        name: 'Samriddhi Shrivastava',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/samriddhi-shrivastava.jpg',
        linkedin: '#'
      },
      {
        name: 'Ankshit Dey',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/ankshit.jpg',
        linkedin: 'https://www.linkedin.com/in/ankshit-dey-074946329'
      },
      {
        name: 'Navya Trisha Singh',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/trisha.jpg',
        linkedin: 'https://www.linkedin.com/in/navya-trisha-singh-23a77a32a'
      },
      {
        name: 'Gauri Nandana M',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/gauri.png',
        linkedin: 'https://www.linkedin.com/in/gauri-nandana-m-463b6b378'
      },
      {
        name: 'Muskan Bisen',
        role: 'Core Member',
        img: '/images/Our Team/PR & Outreach Team/muskan.jpg',
        linkedin: 'https://www.linkedin.com/in/muskan-bisen-572b0733a'
      },
    ],
  },
  {
    id: 'photography-team',
    title: 'Photography Team',
    members: [
      {
        name: 'Harsh Puri Goswami',
        role: 'Lead',
        img: '/images/Our Team/Photography Team/Harsh.jpg',
        linkedin: 'https://www.linkedin.com/in/harsh-puri-goswami-5a654b334?utm_source=share_via&utm_content=profile&utm_medium=member_android'
      },
      {
        name: 'Rachit Rushil Paul',
        role: 'Co-Lead',
        img: '/images/Our Team/Photography Team/rachit.jpeg',
        linkedin: 'https://in.linkedin.com/in/rachit-paul-420723333'
      },
      {
        name: 'Vedant',
        role: 'Core Member',
        img: '/images/Our Team/Photography Team/vedant.jpg',
        linkedin: '#'
      },
      {
        name: 'Saggurti Vivek Raghu',
        role: 'Core Member',
        img: '/images/Our Team/Photography Team/saggurti-raghu.jpg',
        linkedin: '#'
      },
      {
        name: 'Subhang Mishra',
        role: 'Core Member',
        img: '/images/Our Team/Photography Team/subhang-mishra.jpg',
        linkedin: '#'
      },
      {
        name: 'Suryansh Pratap Singh',
        role: 'Core Member',
        img: '/images/Our Team/Photography Team/suryansh-singh.jpg',
        linkedin: '#'
      },
      {
        name: 'Eliza Khan',
        role: 'Core Member',
        img: '/images/Our Team/Photography Team/eliza-khan.jpg',
        linkedin: '#'
      },
      {
        name: 'Kunal Parihar',
        role: 'Core Member',
        img: '/images/Our Team/Photography Team/kunal-parihar.jpg',
        linkedin: '#'
      },
      {
        name: 'Md Jahiruddin Ahmed',
        role: 'Editor',
        img: '/images/Our Team/Photography Team/jahiruddin.jpg',
        linkedin: 'https://www.linkedin.com/in/md-jahiruddin-ahmed-14387b3a1'
      },
      {
        name: 'Atreyi Barma Majumder',
        role: 'Core Member',
        img: '/images/Our Team/Photography Team/Atreyi.jpeg',
        linkedin: 'https://www.linkedin.com/in/atreyi-b-majumder-100458318?utm_source=share_via&utm_content=profile&utm_medium=member_ios'
      },
    ],
  },
  {
    id: 'event-team',
    title: 'Event Team',
    members: [
      {
        name: 'Mekhla Singh',
        role: 'Lead',
        img: '/images/Our Team/Event Mgmt Team/mekhla.jpg',
        linkedin: 'https://www.linkedin.com/in/mekhla-singh-621426277/'
      },
      {
        name: 'P Laxmi Srivastava',
        role: 'Co-Lead',
        img: '/images/Our Team/Event Mgmt Team/laxmi.png',
        linkedin: 'https://www.linkedin.com/in/plaxmi-srivastava-987704379'
      },
      {
        name: 'Anshika Kumari',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/anshika-kumari.jpg',
        linkedin: '#'
      },
      {
        name: 'Vedant Khandelwal',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/vedant-khandelwal.jpg',
        linkedin: '#'
      },
      {
        name: 'Sakshi Leelani',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/sakshi-leelani.jpg',
        linkedin: '#'
      },
      {
        name: 'Anvesha Agrawal',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/anvesha-agrawal.png',
        linkedin: '#'
      },
      {
        name: 'Aadya Lahariya',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/aadya-lahariya.jpeg',
        linkedin: '#'
      },
      {
        name: 'Risha',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/risha.jpg',
        linkedin: '#'
      },
      {
        name: 'Pratyush',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/pratyush.jpeg',
        linkedin: '#'
      },
      {
        name: 'Samriddhi Jha',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/samriddhi-jha.jpg',
        linkedin: '#'
      },
      {
        name: 'Aman Kumar',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/aman-kumar.jpg',
        linkedin: '#'
      },
      {
        name: 'Siddharth Sharma',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/siddharth-sharma.png',
        linkedin: '#'
      },
      {
        name: 'Deepanshu Kumar',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/deepanshu-kumar.jpg',
        linkedin: '#'
      },
      {
        name: 'Kumari Shikha Kushwaha',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/shikha-kushwaha.jpg',
        linkedin: '#'
      },
      {
        name: 'Piyush Kr Thakur',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/piyush-thakur.png',
        linkedin: '#'
      },
      {
        name: 'Akriti Kumari',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/akriti.jpg',
        linkedin: 'https://www.linkedin.com/in/akriti-kumari-b54950324/'
      },
      {
        name: 'Shrishty Priya',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/shristhy.jpg',
        linkedin: 'https://www.linkedin.com/in/shrishty-priya-86943b369/'
      },
      {
        name: 'Tanisha Bariar',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/tanisha.jpg',
        linkedin: '#'
      },
      {
        name: 'Pranshu Pedgaonkar',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/pranshu.jpg',
        linkedin: 'https://www.linkedin.com/in/pranshu-pedgaonkar-55156b37a'
      },
      {
        name: 'Adil Sukumar',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/adil.jpg',
        linkedin: 'https://www.linkedin.com/in/adilsukumar'
      },
      {
        name: 'Aditya Agrawal',
        role: 'Core Member',
        img: '/images/Our Team/Event Mgmt Team/Aditya.jpeg',
        linkedin: 'https://www.linkedin.com/in/aditya-agrawal-7a91a237a?utm_source=share_via&utm_content=profile&utm_medium=member_ios'
      },
    ],
  },
  {
    id: 'design-team',
    title: 'Design Team',
    members: [
      {
        name: 'Tanishqa Sanjay Dange',
        role: 'Lead',
        img: '/images/Our Team/Design Team/Tanishqa.jpg',
        linkedin: 'https://www.linkedin.com/in/tanishqa-dange-2498b1368?utm_source=share_via&utm_content=profile&utm_medium=member_android'
      },
      {
        name: 'Bithol Satapathy',
        role: 'Lead',
        img: '/images/Our Team/Design Team/bithol.png',
        linkedin: 'https://www.linkedin.com/in/bithol-satapathy-3aaa99321?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
      },
      {
        name: 'Bhosale Veerashree Prashantrao',
        role: 'Co-Lead',
        img: '/images/Our Team/Design Team/bhosale.jpg',
        linkedin: 'https://www.linkedin.com/in/veerashri-bhosale-34581a324'
      },
      {
        name: 'Akshat Mujmer',
        role: 'Core Member',
        img: '/images/Our Team/Design Team/akshat-mujmer.jpeg',
        linkedin: '#'
      },
      {
        name: 'Knishka Kumari',
        role: 'Core Member',
        img: '/images/Our Team/Design Team/knishka-kumari.jpg',
        linkedin: '#'
      },
      {
        name: 'Bhavya Bhardwaj',
        role: 'Core Member',
        img: '/images/Our Team/Design Team/bhavya-bhardwaj.jpeg',
        linkedin: '#'
      },
      {
        name: 'Sehaj Jain',
        role: 'Core Member',
        img: '/images/Our Team/Design Team/sahej.jpg',
        linkedin: 'https://www.linkedin.com/in/sehaj-jain-66a183310?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
      },
      {
        name: 'Anisha Garg',
        role: 'Core Member',
        img: '/images/Our Team/Design Team/anisha.jpg',
        linkedin: 'https://www.linkedin.com/in/anisha-garg-b90918349'
      },
      {
        name: 'Vanya Singhal',
        role: 'Core Member',
        img: '/images/Our Team/Design Team/vanya.jpg',
        linkedin: 'https://www.linkedin.com/in/vanya-singhal-bb43a2331'
      },
      {
        name: 'Kethineni Venkata Avinash',
        role: 'Core Member',
        img: '/images/Our Team/Design Team/Kethineni.jpg',
        linkedin: 'https://www.linkedin.com/in/kethinenivenkataavinash/'
      },
    ],
  },
  {
    id: 'social-media-team',
    title: 'Social Media Team',
    members: [
      {
        name: 'Rabhya Grover',
        role: 'Lead',
        img: '/images/Our Team/Social Media/rabhya.jpeg',
        linkedin: 'https://www.linkedin.com/in/rabhya-grover-9a552833a'
      },
      {
        name: 'Rishabh Nambiar',
        role: 'Co-Lead',
        img: '/images/Our Team/Social Media/Rishabh.jpeg',
        linkedin: 'https://www.linkedin.com/in/rishabh-nambiar-59484b383?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app'
      },
      {
        name: 'Anay Jain',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/anay-jain.jpeg',
        linkedin: '#'
      },
      {
        name: 'Nupur Sabnani',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/nupur-sabnani.jpeg',
        linkedin: '#'
      },
      {
        name: 'Shrishti Sirwani',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/shrishti-sirwani.jpg',
        linkedin: '#'
      },
      {
        name: 'Lehar Khemnani',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/lehar-khemnani.jpg',
        linkedin: '#'
      },
      {
        name: 'Prachi Mirchandani',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/prachi-mirchandani.jpg',
        linkedin: '#'
      },
      {
        name: 'Daksh Harwani',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/daksh-harwani.jpeg',
        linkedin: '#'
      },
      {
        name: 'Aditi Pandey',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/aditi-pandey.png',
        linkedin: '#'
      },
      {
        name: 'Aaryesh Rahul Thorat',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/aaryesh-thorat.jpg',
        linkedin: '#'
      },
      {
        name: 'Aditya Kumar',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/aditya-kumar.jpg',
        linkedin: '#'
      },
      {
        name: 'Archita Shukla',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/archita.jpg',
        linkedin: 'https://www.linkedin.com/in/archita-shukla-a6727230a'
      },
      {
        name: 'Sanskriti Tyagi',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/Sanskriti.jpg',
        linkedin: 'https://www.linkedin.com/in/sanskriti-tyagi-0a452537b?utm_source=share_via&utm_content=profile&utm_medium=member_android'
      },
      {
        name: 'Kritika Aryan',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/Kritika.jpg',
        linkedin: 'https://www.linkedin.com/in/kritika-aryan-a65b203ba'
      },
      {
        name: 'Manya Gupta',
        role: 'Core Member',
        img: '/images/Our Team/Social Media/Manya.webp',
        linkedin: 'https://www.linkedin.com/in/manya-gupta-367745407'
      },
    ],
  },
  {
    id: 'content-team',
    title: 'Content Team',
    members: [
      {
        name: 'Rudra Narayan Mishra',
        role: 'Lead',
        img: '/images/Our Team/Content Team/rudra.jpg',
        linkedin: 'https://www.linkedin.com/in/rudra-narayan-mishra-b9a727327?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
      },
      {
        name: 'Shreya Sahu',
        role: 'Co-Lead',
        img: '/images/Our Team/Content Team/shreya.jpg',
        linkedin: 'https://www.linkedin.com/in/shreya-sahu-a247b0395'
      },
      {
        name: 'Harshal Subhash Pawar',
        role: 'Core Member',
        img: '/images/Our Team/Content Team/harshal-pawar.jpg',
        linkedin: '#'
      },
      {
        name: 'Rohitashwa Pandey',
        role: 'Core Member',
        img: '/images/Our Team/Content Team/rohitashwa-pandey.jpg',
        linkedin: '#'
      },
      {
        name: 'Aakarsha Parashar',
        role: 'Core Member',
        img: '/images/Our Team/Content Team/aakarsha-parashar.jpg',
        linkedin: '#'
      },
      {
        name: 'Himakshi Sharma',
        role: 'Core Member',
        img: '/images/Our Team/Content Team/himakshi-sharma.png',
        linkedin: '#'
      },
      {
        name: 'Apurva Arya',
        role: 'Core Member',
        img: '/images/Our Team/Content Team/apurva-arya.jpg',
        linkedin: '#'
      },
      {
        name: 'Ranveer Dutta',
        role: 'Core Member',
        img: '/images/Our Team/Content Team/ranveer-dutta.jpg',
        linkedin: '#'
      },
      {
        name: 'A Pragya Sharma',
        role: 'Core Member',
        img: '/images/Our Team/Content Team/pragya-sharma.png',
        linkedin: '#'
      },
      {
        name: 'Riya Shukla',
        role: 'Core Member',
        img: '/images/Our Team/Content Team/riya.jpg',
        linkedin: 'https://www.linkedin.com/in/riya-shukla-277495324'
      },
      {
        name: 'Shaurya Anurag',
        role: 'Core Member',
        img: '/images/Our Team/Content Team/shaurya.jpeg',
        linkedin: 'https://www.linkedin.com/in/shauryaanurag'
      },
      {
        name: 'Shilpi Kumari',
        role: 'Core Member',
        img: '/images/Our Team/Content Team/shilpi.jpg',
        linkedin: 'https://www.linkedin.com/in/shilpi-kumari-334a511b8'
      },
      {
        name: 'Soumya Chouhan',
        role: 'Core Member',
        img: '/images/Our Team/Content Team/soumya.jpg',
        linkedin: '#'
      },
      {
        name: 'Tanisha Sharma',
        role: 'Core Member',
        img: '/images/Our Team/Content Team/tanisha.jpg',
        linkedin: 'https://www.linkedin.com/in/tanisha-sharma-a50989324'
      },
    ],
  },
];

const renderCard = (member, idx) => (
  <a
    key={idx}
    href={member.linkedin || '#'}
    target={member.linkedin && member.linkedin !== '#' ? '_blank' : undefined}
    rel={member.linkedin && member.linkedin !== '#' ? 'noopener noreferrer' : undefined}
    className="member-card"
  >
    <div className="member-image-wrapper">
      <img
        src={member.img}
        alt={member.name}
        className="member-image"
        loading="lazy"
      />
      <div className="member-overlay">
        <span className="view-profile">View Profile</span>
      </div>
    </div>
    <div className="member-info">
      <h3 className="member-name">{member.name}</h3>
      <p className="member-role">{member.role}</p>
    </div>
  </a>
);

const TeamMembers = () => {
  const [selectedTeam, setSelectedTeam] = useState('panel-team');

  return (
    <section id="team" className="team-members-section py-16 scroll-mt-[90px]">
      <div className="container">
        <h2 className="team-members-title text-center text-[3rem] font-extrabold mb-8 text-white">Our Teams</h2>
        <p className="team-members-subtitle text-center text-[color:var(--text-secondary)] mb-12 max-w-[700px] mx-auto">
          Meet the passionate individuals driving VITERA's mission forward across different domains
        </p>

        {/* Team Navigation */}
        <div className="team-nav w-full flex justify-center">
          {teams.map((t) => (
            <button
              key={t.id}
              className={`team-nav-btn ${selectedTeam === t.id ? 'active' : ''}`}
              onClick={() => setSelectedTeam(t.id)}
            >
              {t.title}
            </button>
          ))}
        </div>

        {/* Team Members Grid */}
        <div className="team-members-container w-full">
          {teams.map((team) => (
            <div
              key={team.id}
              className={`team-section ${selectedTeam === team.id ? 'active' : ''}`}
            >
              <div className="members-grid">
                {team.members.map((member, idx) => renderCard(member, idx))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamMembers;
