import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, Clock, Users, Star, BookOpen, Award, Globe } from 'lucide-react';
import { initialCourses } from '../data/courses';

const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const course = initialCourses.find(c => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h1>
          <Link to="/courses" className="text-blue-600 hover:underline">
            Back to courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/courses"
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Courses</span>
          </Link>
        </motion.div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="md:flex">
            <motion.div
              className="md:w-1/2"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-64 md:h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <motion.button
                    className="bg-white/90 backdrop-blur-sm rounded-full p-6 hover:bg-white transition-colors group"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Play className="w-12 h-12 text-blue-600 group-hover:text-blue-700" />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="md:w-1/2 p-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="mb-4">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                  course.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                  course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {course.level}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {course.title}
              </h1>
              <p className="text-xl font-bold text-blue-600 mb-6 text-right" dir="rtl">
                {course.titleArabic}
              </p>

              <p className="text-gray-600 mb-6 leading-relaxed">
                {course.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">{course.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">{course.lessons} lessons</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">{course.students} students</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span className="text-gray-700">{course.rating} rating</span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-sm text-gray-500">Instructor</p>
                  <p className="text-lg font-semibold text-gray-900">{course.instructor}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Price</p>
                  <p className="text-3xl font-bold text-blue-600">${course.price}</p>
                </div>
              </div>

              <motion.button
                className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="w-6 h-6" />
                <span>Start Learning Now</span>
              </motion.button>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          <motion.div
            className="lg:col-span-2 bg-white rounded-xl shadow-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Overview</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">What you'll learn</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start space-x-2">
                    <Award className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>Master Arabic alphabet and pronunciation</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Award className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>Build vocabulary for everyday conversations</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Award className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>Understand Arabic grammar fundamentals</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Award className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>Practice reading and writing skills</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Course Features</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start space-x-2">
                    <Globe className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Interactive lessons with audio pronunciation</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Globe className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Cultural context and real-world applications</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Globe className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Lifetime access to course materials</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Globe className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Certificate of completion</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white rounded-xl shadow-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6">About the Instructor</h3>
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">M</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900">Master Mohamed</h4>
              <p className="text-blue-600 font-medium">Arabic Language Expert</p>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              With over 15 years of experience teaching Arabic to international students, 
              Master Mohamed brings passion and expertise to every lesson. He holds advanced 
              degrees in Arabic linguistics and has helped thousands of students master the language.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;