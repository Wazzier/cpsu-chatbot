import React, { useState, useEffect, useRef, memo } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../header";

// Import the correct section components for Academic Information
import AcademicLoad from "./Academic_Information/AcademicLoad";
import AcademicYear from "./Academic_Information/AcademicYear";
import AdmissionAndReadmission from "./Academic_Information/AdmissionAndReadmission";
import AdvanceSubjectAndBacksubject from "./Academic_Information/AdvanceSubjectAndBacksubject";
import ChangeOfGrades from "./Academic_Information/ChangeOfGrades";
import ClassificationOfStudent from "./Academic_Information/ClassificationOfStudent";
import CourseNumbering from "./Academic_Information/CourseNumbering";
import CreditUnit from "./Academic_Information/CreditUnit";
import CrossEnrollment from "./Academic_Information/CrossEnrollment";
import Dropping from "./Academic_Information/Dropping";
import Examination from "./Academic_Information/Examination";
import ExcessOrOverload from "./Academic_Information/ExcessOrOverload";
import GradingSystem from "./Academic_Information/GradingSystem";
import GraduationRequirements from "./Academic_Information/GraduationRequirements";
import IncompleteGrade from "./Academic_Information/IncompleteGrade";
import LanguagePolicy from "./Academic_Information/LanguagePolicy";
import LeaveOfAbsence from "./Academic_Information/LeaveOfAbsence";
import Others from "./Academic_Information/Others";
import PersonelEnrolling from "./Academic_Information/PersonelEnrolling";
import PreRequisite from "./Academic_Information/PreRequisite";
import ReturningStudents from "./Academic_Information/ReturningStudents";
import SchoolRecord from "./Academic_Information/SchoolRecord";
import SchoolRecordsTransferStudent from "./Academic_Information/SchoolRecordsTransferStudent";
import SubjectLoad from "./Academic_Information/SubjectLoad";
import TransferofCpsuStudent from "./Academic_Information/TransferofCpsuStudent";
import Conditional from "./Academic_Information/Conditional";

// Memoized Loading Spinner Component
const LoadingSpinner = memo(() => (
  <div
    className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 z-50"
    role="status"
    aria-label="Loading"
  >
    <div className="text-center">
      <div className="flex space-x-2 mb-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="w-4 h-4 bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] rounded-full animate-bounce"
            style={{ animationDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
    </div>
  </div>
));

// Simple Sidebar Navigation Component - FIXED BULLET ALIGNMENT
const SidebarNav = ({ sections, activeSection, onSectionClick }) => (
  <div className="sticky top-32 bg-white rounded-xl shadow-lg p-6 border border-gray-200">
    <h3 className="text-lg font-semibold text-gray-800 mb-4 pb-3 border-b border-gray-200">
      Quick Navigation
    </h3>
    
    <nav className="max-h-[400px] overflow-y-auto pr-2">
      <div className="space-y-2">
        {sections.map((section, index) => (
          <button
            key={index}
            onClick={() => onSectionClick(section.ref)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${
              activeSection === section.id
                ? 'bg-[#3eb489] text-white shadow-sm'
                : 'text-gray-700 hover:bg-gray-50 hover:text-[#3eb489]'
            }`}
          >
            <div className="flex items-center">
              <span className={`mr-3 flex-shrink-0 text-xl ${
                activeSection === section.id ? 'text-white' : 'text-[#3eb489]'
              }`}>
                •
              </span>
              <span className="text-sm font-medium break-words text-left">
                {section.label}
              </span>
            </div>
          </button>
        ))}
      </div>
    </nav>
  </div>
);

// Handbook Item Component
const HandbookItem = ({ item, index }) => (
  <li className="group">
    <Link
      to={`/${item.replace(/\s+/g, "-").toLowerCase()}`}
      className="flex items-center space-x-4 p-4 rounded-xl hover:bg-gradient-to-r hover:from-[#3eb489]/5 hover:to-[#2d8b6d]/5 transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="relative">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3eb489]/10 to-[#2d8b6d]/10 flex items-center justify-center group-hover:from-[#3eb489]/20 group-hover:to-[#2d8b6d]/20 transition-all duration-300">
          <span className="text-lg font-bold text-white">{index + 1}</span>
        </div>
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#3eb489] to-[#2d8b6d] opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      </div>
      <div className="flex-1 min-w-0">
        <span className="text-[#ffffff] font-medium group-hover:text-[#2d8b6d] transition-colors duration-300 line-clamp-2">
          {item}
        </span>
      </div>
      <div className="opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
        <svg className="w-5 h-5 text-[#3eb489]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </div>
    </Link>
  </li>
);

// Main Component
const AcademicInformation = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const navigate = useNavigate();

  // Refs for scrolling to sections
  const academicLoadRef = useRef(null);
  const academicYearRef = useRef(null);
  const admissionAndReadmissionRef = useRef(null);
  const advanceSubjectAndBacksubjectRef = useRef(null);
  const changeOfGradesRef = useRef(null);
  const classificationOfStudentRef = useRef(null);
  const courseNumberingRef = useRef(null);
  const creditUnitRef = useRef(null);
  const crossEnrollmentRef = useRef(null);
  const droppingRef = useRef(null);
  const examinationRef = useRef(null);
  const excessOrOverloadRef = useRef(null);
  const gradingSystemRef = useRef(null);
  const graduationRequirementsRef = useRef(null);
  const incompleteGradeRef = useRef(null);
  const languagePolicyRef = useRef(null);
  const leaveOfAbsenceRef = useRef(null);
  const othersRef = useRef(null);
  const personelEnrollingRef = useRef(null);
  const preRequisiteRef = useRef(null);
  const returningStudentsRef = useRef(null);
  const schoolRecordRef = useRef(null);
  const schoolRecordsTransferStudentRef = useRef(null);
  const subjectLoadRef = useRef(null);
  const transferofCpsuStudentRef = useRef(null);
  const ConditionalRef = useRef(null);

  // Navigation sections data - REMOVED ICONS
  const sections = [
    { id: 'academicLoad', label: 'Academic Load', ref: academicLoadRef },
    { id: 'academicYear', label: 'Academic Year', ref: academicYearRef },
    { id: 'admissionReadmission', label: 'Admission & Readmission', ref: admissionAndReadmissionRef },
    { id: 'advanceSubject', label: 'Advance Subjects', ref: advanceSubjectAndBacksubjectRef },
    { id: 'changeGrades', label: 'Grade Changes', ref: changeOfGradesRef },
    { id: 'classification', label: 'Student Classification', ref: classificationOfStudentRef },
    { id: 'courseNumbering', label: 'Course Numbering', ref: courseNumberingRef },
    { id: 'creditUnit', label: 'Credit Units', ref: creditUnitRef },
    { id: 'crossEnrollment', label: 'Cross Enrollment', ref: crossEnrollmentRef },
    { id: 'dropping', label: 'Dropping Subjects', ref: droppingRef },
    { id: 'examination', label: 'Examinations', ref: examinationRef },
    { id: 'excessOverload', label: 'Excess Load', ref: excessOrOverloadRef },
    { id: 'gradingSystem', label: 'Grading System', ref: gradingSystemRef },
    { id: 'graduation', label: 'Graduation Requirements', ref: graduationRequirementsRef },
    { id: 'incompleteGrade', label: 'Incomplete Grades', ref: incompleteGradeRef },
    { id: 'languagePolicy', label: 'Language Policy', ref: languagePolicyRef },
    { id: 'leaveAbsence', label: 'Leave of Absence', ref: leaveOfAbsenceRef },
    { id: 'others', label: 'Other Policies', ref: othersRef },
    { id: 'personnelEnrolling', label: 'Personnel Enrollment', ref: personelEnrollingRef },
    { id: 'prerequisite', label: 'Pre-requisites', ref: preRequisiteRef },
    { id: 'returningStudents', label: 'Returning Students', ref: returningStudentsRef },
    { id: 'schoolRecord', label: 'School Records', ref: schoolRecordRef },
    { id: 'transferRecords', label: 'Transfer Records', ref: schoolRecordsTransferStudentRef },
    { id: 'subjectLoad', label: 'Subject Load', ref: subjectLoadRef },
    { id: 'cpsuTransfer', label: 'CPSU Transfers', ref: transferofCpsuStudentRef },
    { id: 'studentTransfer', label: 'Student Transfers', ref: ConditionalRef },
  ];

  // Handbook content data
  const leftColumnItems = [
    "Institutional Background",
    "Curricular Programs",
    "Admission and Retention Policies",
    "Academic Information",
    "Management of the Office of Student Services and Affairs",
    "Rights and Responsibilities of Students",
    "Criteria for Academic Honors",
    "Library Rules and Regulations",
    "Guidelines for Internship, Educational Tour, Off-Campus Activity",
    "Policies for Drug Testing",
  ];

  const rightColumnItems = [
    "Policies on Student Discipline",
    "Campus Good Manners and Right Conduct, Student Relationships",
    "Guidelines for Student Organizations",
    "Prevention Measures Against Violence and Sanctions of Fraternities & Other Organizations",
    "Republic Acts 8049, 9165, 7877, 9262, 7610, 9710, 11313, 10627, 7277, 9442, 8972, 11166, 11036, 8371, 10931",
    "Students' Rights Against Unreasonable Search and Seizures",
    "CPSU Crime Prevention Committee",
    "School Fees",
    "CPSU Alma Mater Song",
  ];

  // Initial loading effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Scroll effects
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        if (section.ref.current) {
          const element = section.ref.current;
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to section function
  const scrollToRef = (ref) => {
    if (ref && ref.current) {
      const offset = 120;
      const elementPosition = ref.current.offsetTop - offset;
      window.scrollTo({ top: elementPosition, behavior: "smooth" });
    }
  };

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <Header />
      
      {/* Hero Banner */}
      <section className="relative min-h-[80vh] bg-gradient-to-br from-[#3eb489] via-[#2d8b6d] to-[#1a6b4e] flex items-center justify-center overflow-hidden pt-16">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-64 h-64 rounded-full bg-white/5 animate-float"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${10 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-8 left-8 z-20 flex items-center space-x-3 bg-white/20 backdrop-blur-lg text-white px-5 py-3 rounded-2xl hover:bg-white/30 hover:scale-105 transition-all duration-500 group"
          aria-label="Go back to home page"
        >
          <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="font-semibold">Back to Home</span>
        </button>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
          <div className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-xl px-6 py-3 rounded-2xl mb-8 animate-fadeInUp">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-150"></div>
              <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-300"></div>
            </div>
            <span className="text-sm font-semibold tracking-wide">Academic Information Portal</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight animate-fadeInUp delay-100">
            Academic <br />
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Information
            </span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-white/90 leading-relaxed max-w-4xl mx-auto mb-12 animate-fadeInUp delay-200">
            Comprehensive guide to CPSU's academic policies, procedures, and requirements 
            for successful academic journey and degree completion
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center animate-fadeInUp delay-300">
            <button
              onClick={() => scrollToRef(academicLoadRef)}
              className="px-8 py-4 bg-white/20 backdrop-blur-lg text-white rounded-2xl hover:bg-white/30 hover:scale-105 transition-all duration-500 font-semibold flex items-center space-x-3"
            >
              <span>Explore Policies</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button
              onClick={() => navigate("/chat")}
              className="px-8 py-4 bg-white text-[#3eb489] rounded-2xl hover:bg-gray-100 hover:scale-105 transition-all duration-500 font-semibold flex items-center space-x-3"
            >
              <span>Ask ChatHat</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="min-h-screen bg-gradient-to-br from-white to-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <section className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Policies and Procedures</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore CPSU's comprehensive academic guidelines, grading systems, and degree 
                requirements for a successful educational journey
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar Navigation - FIXED ALIGNMENT */}
            <div className="lg:col-span-1">
              <SidebarNav 
                sections={sections} 
                activeSection={activeSection}
                onSectionClick={scrollToRef}
              />
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3 space-y-16">
              <AcademicLoad ref={academicLoadRef} />
              <AcademicYear ref={academicYearRef} />
              <AdmissionAndReadmission ref={admissionAndReadmissionRef} />
              <AdvanceSubjectAndBacksubject ref={advanceSubjectAndBacksubjectRef} />
              <ChangeOfGrades ref={changeOfGradesRef} />
              <ClassificationOfStudent ref={classificationOfStudentRef} />
              <CourseNumbering ref={courseNumberingRef} />
              <CreditUnit ref={creditUnitRef} />
              <CrossEnrollment ref={crossEnrollmentRef} />
              <Dropping ref={droppingRef} />
              <Examination ref={examinationRef} />
              <ExcessOrOverload ref={excessOrOverloadRef} />
              <GradingSystem ref={gradingSystemRef} />
              <GraduationRequirements ref={graduationRequirementsRef} />
              <IncompleteGrade ref={incompleteGradeRef} />
              <LanguagePolicy ref={languagePolicyRef} />
              <LeaveOfAbsence ref={leaveOfAbsenceRef} />
              <Others ref={othersRef} />
              <PersonelEnrolling ref={personelEnrollingRef} />
              <PreRequisite ref={preRequisiteRef} />
              <ReturningStudents ref={returningStudentsRef} />
              <SchoolRecord ref={schoolRecordRef} />
              <SchoolRecordsTransferStudent ref={schoolRecordsTransferStudentRef} />
              <SubjectLoad ref={subjectLoadRef} />
              <TransferofCpsuStudent ref={transferofCpsuStudentRef} />
              <Conditional ref={ConditionalRef} />
            </div>
          </div>
        </div>
      </main>

      {/* UPDATED FOOTER - CHANGED COLOR THEME */}
      <footer className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3eb489] to-[#2d8b6d] flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
            <h3 className="text-4xl font-bold text-white mb-4">
              Complete <span className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] bg-clip-text text-transparent">Handbook</span> Contents
            </h3>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Explore all sections of the CPSU Student Handbook
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Handbook Part I */}
            <div className="bg-gray-700/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-600/50">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3eb489] to-[#2d8b6d] flex items-center justify-center">
                  <span className="text-white font-bold text-lg">I</span>
                </div>
                <h4 className="text-2xl font-bold text-white">Handbook Part I</h4>
              </div>
              <ul className="space-y-3">
                {leftColumnItems.map((item, index) => (
                  <HandbookItem key={index} item={item} index={index} />
                ))}
              </ul>
            </div>

            {/* Handbook Part II */}
            <div className="bg-gray-700/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-600/50">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3eb489] to-[#2d8b6d] flex items-center justify-center">
                  <span className="text-white font-bold text-lg">II</span>
                </div>
                <h4 className="text-2xl font-bold text-white">Handbook Part II</h4>
              </div>
              <ul className="space-y-3">
                {rightColumnItems.map((item, index) => (
                  <HandbookItem key={index} item={item} index={index + leftColumnItems.length} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Chat Button - SIMPLIFIED & SMALLER */}
      <Link
        to="/chat"
        className="fixed bottom-6 left-6 z-50 flex items-center space-x-3 bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-300 group"
        aria-label="Chat with AI Assistant"
      >
        <div className="relative">
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
            <img src="/img/icon.png" alt="Chat icon" className="w-5 h-5" />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse border border-white"></div>
        </div>
        <span className="font-medium text-sm hidden sm:inline">Chat</span>
        <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </Link>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] text-white p-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#3eb489]/30"
          aria-label="Back to top"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}

      {/* Animation styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float {
          animation: float 20s ease-in-out infinite;
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-fadeInUp.delay-100 {
          animation-delay: 0.1s;
          opacity: 0;
        }
        .animate-fadeInUp.delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
        }
        .animate-fadeInUp.delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
        }
      `}</style>
    </>
  );
};

export default AcademicInformation;