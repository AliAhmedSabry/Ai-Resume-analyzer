import { Course } from '../types';

export const initialCourses: Course[] = [
  {
    id: '1',
    title: 'Arabic Alphabet Mastery',
    titleArabic: 'إتقان الحروف العربية',
    description: 'Master the Arabic alphabet with interactive lessons and pronunciation guides.',
    descriptionArabic: 'أتقن الحروف العربية مع دروس تفاعلية وأدلة النطق',
    instructor: 'Mohamed',
    duration: '4 weeks',
    level: 'Beginner',
    price: 99,
    image: 'https://images.pexels.com/photos/267669/pexels-photo-267669.jpeg',
    videoUrl: 'https://example.com/video1',
    lessons: 28,
    students: 1250,
    rating: 4.9,
    category: 'Fundamentals'
  },
  {
    id: '2',
    title: 'Quranic Arabic',
    titleArabic: 'العربية القرآنية',
    description: 'Learn classical Arabic through Quranic verses and Islamic texts.',
    descriptionArabic: 'تعلم العربية الفصحى من خلال الآيات القرآنية والنصوص الإسلامية',
    instructor: 'Mohamed',
    duration: '12 weeks',
    level: 'Intermediate',
    price: 199,
    image: 'https://images.pexels.com/photos/8815188/pexels-photo-8815188.jpeg',
    videoUrl: 'https://example.com/video2',
    lessons: 48,
    students: 890,
    rating: 4.8,
    category: 'Religious'
  },
  {
    id: '3',
    title: 'Modern Standard Arabic',
    titleArabic: 'العربية الفصحى المعاصرة',
    description: 'Master contemporary Arabic for business, media, and academic purposes.',
    descriptionArabic: 'أتقن العربية المعاصرة للأعمال والإعلام والأغراض الأكاديمية',
    instructor: 'Mohamed',
    duration: '16 weeks',
    level: 'Advanced',
    price: 299,
    image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg',
    videoUrl: 'https://example.com/video3',
    lessons: 64,
    students: 567,
    rating: 4.9,
    category: 'Academic'
  }
];
