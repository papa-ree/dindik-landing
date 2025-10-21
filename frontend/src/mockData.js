// Mock data for Ponorogo Education Department Landing Page
// This structure is backend-ready and will be replaced with API calls

export const heroData = {
  title: "Empowering Smart and Character-Building Education in Ponorogo",
  subtitle: "Official portal of the Department of Education Ponorogo – information, services, and innovation in one place.",
  primaryButton: "Open Application Portal",
  secondaryButton: "Explore Education Programs",
  image: "https://images.unsplash.com/photo-1742549586702-c23994895082?w=1200"
};

export const applications = [
  { id: 1, name: "Dapodik", icon: "Database", category: "Teacher", url: "#", description: "Basic Education Data" },
  { id: 2, name: "E-Office", icon: "FileText", category: "Teacher", url: "#", description: "Electronic Office System" },
  { id: 3, name: "Employee System", icon: "Users", category: "Teacher", url: "#", description: "Staff Management" },
  { id: 4, name: "Scholarship", icon: "Award", category: "Student", url: "#", description: "Student Financial Aid" },
  { id: 5, name: "PPDB Online", icon: "UserPlus", category: "Public", url: "#", description: "New Student Admission" },
  { id: 6, name: "E-Learning", icon: "BookOpen", category: "Student", url: "#", description: "Online Learning Platform" },
  { id: 7, name: "School Data", icon: "School", category: "School", url: "#", description: "School Information System" },
  { id: 8, name: "Achievement Portal", icon: "Trophy", category: "Student", url: "#", description: "Student Achievement Records" },
  { id: 9, name: "Teacher Training", icon: "GraduationCap", category: "Teacher", url: "#", description: "Professional Development" }
];

export const newsData = [
  {
    id: 1,
    title: "New Curriculum Implementation for 2025 Academic Year",
    excerpt: "Ponorogo Education Department announces comprehensive curriculum updates focusing on digital literacy and character building.",
    date: "2025-08-15",
    category: "Policy",
    image: "https://images.pexels.com/photos/31940733/pexels-photo-31940733.jpeg?w=600"
  },
  {
    id: 2,
    title: "100 Teachers Receive Digital Teaching Training",
    excerpt: "Professional development program equips educators with modern teaching methodologies and technology integration.",
    date: "2025-08-10",
    category: "Activity",
    image: "https://images.unsplash.com/photo-1759922378123-a1f4f1e39bae?w=600"
  },
  {
    id: 3,
    title: "Ponorogo Students Win National Science Competition",
    excerpt: "Three high school teams from Ponorogo secured top positions in the National Science Olympiad.",
    date: "2025-08-08",
    category: "Achievement",
    image: "https://images.pexels.com/photos/5849168/pexels-photo-5849168.jpeg?w=600"
  }
];

export const eventsData = [
  {
    id: 1,
    date: "2025-09-01",
    title: "New Academic Year Opening Ceremony",
    description: "Official ceremony for the 2025/2026 academic year across all schools in Ponorogo"
  },
  {
    id: 2,
    date: "2025-09-15",
    title: "Digital Literacy Workshop for Elementary Teachers",
    description: "Two-day intensive training on integrating technology in classroom instruction"
  },
  {
    id: 3,
    date: "2025-10-02",
    title: "Batik Day Celebration in Schools",
    description: "Cultural education program highlighting Ponorogo's traditional batik heritage"
  },
  {
    id: 4,
    date: "2025-10-20",
    title: "Regional Education Conference",
    description: "Annual gathering of education stakeholders to discuss innovation and best practices"
  }
];

export const programsData = [
  {
    id: 1,
    title: "Smart School Program",
    description: "Transforming schools with modern infrastructure, digital tools, and innovative learning environments.",
    image: "https://images.unsplash.com/photo-1759922378123-a1f4f1e39bae?w=800"
  },
  {
    id: 2,
    title: "Digital Learning Transformation",
    description: "Comprehensive initiative to integrate technology across all levels of education in Ponorogo.",
    image: "https://images.pexels.com/photos/31940733/pexels-photo-31940733.jpeg?w=800"
  },
  {
    id: 3,
    title: "Child-Friendly Schools",
    description: "Creating safe, inclusive, and supportive learning environments for every student.",
    image: "https://images.pexels.com/photos/5849168/pexels-photo-5849168.jpeg?w=800"
  },
  {
    id: 4,
    title: "Scholarship for Excellence",
    description: "Financial support program for outstanding students to pursue higher education and achieve their dreams.",
    image: "https://images.unsplash.com/photo-1742549586702-c23994895082?w=800"
  }
];

export const leadershipData = {
  name: "Dr. Suhartono, M.Pd.",
  position: "Head of Education Department",
  message: "Welcome to the official portal of Ponorogo Education Department. We are committed to providing quality education that nurtures both intellect and character, preparing our students for the challenges of tomorrow while honoring our cultural heritage.",
  image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400"
};

export const statisticsData = [
  { label: "Schools", value: 560 },
  { label: "Teachers", value: 12000 },
  { label: "Students", value: 80000 },
  { label: "Programs", value: 25 }
];

export const testimonialsData = [
  {
    id: 1,
    name: "Ibu Sri Wahyuni",
    role: "Elementary School Teacher",
    school: "SD Negeri 1 Ponorogo",
    message: "The digital training programs have transformed how I teach. My students are more engaged and learning outcomes have improved significantly.",
    avatar: "https://i.pravatar.cc/150?img=1"
  },
  {
    id: 2,
    name: "Ahmad Fauzi",
    role: "High School Student",
    school: "SMA Negeri 1 Ponorogo",
    message: "Thanks to the scholarship program, I can now pursue my dream of becoming an engineer. The support from the Education Department has been life-changing.",
    avatar: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: 3,
    name: "Bapak Hendra Wijaya",
    role: "School Principal",
    school: "SMP Negeri 2 Ponorogo",
    message: "The Smart School initiative has modernized our facilities and teaching methods. Our school is now equipped for 21st-century education.",
    avatar: "https://i.pravatar.cc/150?img=33"
  }
];

export const schoolsMapData = [
  { id: 1, name: "SD Negeri 1 Ponorogo", type: "Elementary", status: "Public", principal: "Ibu Suryani", lat: -7.866, lng: 111.462 },
  { id: 2, name: "SMP Negeri 1 Ponorogo", type: "Junior High", status: "Public", principal: "Bapak Supriyanto", lat: -7.868, lng: 111.465 },
  { id: 3, name: "SMA Negeri 1 Ponorogo", type: "High School", status: "Public", principal: "Dr. Bambang Susilo", lat: -7.870, lng: 111.460 },
  { id: 4, name: "SD Muhammadiyah Ponorogo", type: "Elementary", status: "Private", principal: "Ibu Nurhasanah", lat: -7.864, lng: 111.468 },
  { id: 5, name: "SMP Al-Azhar Ponorogo", type: "Junior High", status: "Private", principal: "Ustadz Muhammad Ali", lat: -7.872, lng: 111.458 }
];

export const socialMediaData = [
  { name: "Facebook", url: "https://facebook.com/disdikponorogo", icon: "Facebook" },
  { name: "Instagram", url: "https://instagram.com/disdikponorogo", icon: "Instagram" },
  { name: "YouTube", url: "https://youtube.com/@disdikponorogo", icon: "Youtube" },
  { name: "TikTok", url: "https://tiktok.com/@disdikponorogo", icon: "Music" }
];

export const contactData = {
  address: "Jl. Soekarno Hatta No. 123, Ponorogo, Jawa Timur 63411",
  phone: "+62 352 481234",
  email: "info@disdik.ponorogo.go.id",
  whatsapp: "+62 812 3456 7890"
};