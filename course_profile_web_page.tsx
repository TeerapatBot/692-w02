import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  User,
  FileText,
  Code2,
  CheckCircle2,
  Clock,
  AlertCircle,
  Calendar,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Award,
  Sparkles,
  Filter,
  X,
  Menu,
  ChevronRight,
  Layers,
  Send,
  GraduationCap,
  Terminal,
  Copy,
  Check
} from 'lucide-react';

// ============================================================================
// 1. CUSTOM COMPONENT: SkillBadge (ป้ายแสดงทักษะและความเชี่ยวชาญ)
// ============================================================================
const SkillBadge = ({ name, level, category }) => {
  // กำหนดสีตามหมวดหมู่ของทักษะ
  const getCategoryStyle = (cat) => {
    switch (cat) {
      case 'Frontend':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100';
      case 'Backend':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100';
      case 'Tools':
        return 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100';
    }
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium transition-all duration-200 shadow-xs hover:shadow-sm ${getCategoryStyle(
        category
      )}`}
    >
      <span className="font-semibold">{name}</span>
      {level && (
        <span className="text-xs px-2 py-0.5 rounded-full bg-white/80 text-slate-600 font-normal">
          {level}
        </span>
      )}
    </div>
  );
};

// ============================================================================
// 2. CUSTOM COMPONENT: Navbar (แถบนำทางหลัก รองรับทั้ง Desktop และ Mobile)
// ============================================================================
const Navbar = ({ activeSection, onNavigate, onOpenArchitecture }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'หน้าแรก (Home)', icon: BookOpen },
    { id: 'bio', label: 'ประวัติผู้เรียน (Bio)', icon: User },
    { id: 'assignment', label: 'งานที่มอบหมาย (Assignment)', icon: FileText },
  ];

  const handleNavClick = (id) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/80'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Course Code */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-700 flex items-center justify-center text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold tracking-wider uppercase text-indigo-600 block">
                CS-304 • 2/2569
              </span>
              <h1 className="text-base sm:text-lg font-bold text-slate-800 leading-tight">
                Web App Dev
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-2xs'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Button (Component Guide) & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenArchitecture}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-xs cursor-pointer"
              title="ดูโครงสร้าง Custom Components"
            >
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>โครงสร้าง Components</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl text-slate-600 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-1.5 shadow-lg">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenArchitecture();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-slate-900 text-white"
            >
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>ดูโครงสร้าง Custom Components</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

// ============================================================================
// 3. CUSTOM COMPONENT: HeroSection (ส่วนต้อนรับและภาพรวมรายวิชา - Home)
// ============================================================================
const HeroSection = ({ courseInfo, stats, onExploreAssignments }) => {
  return (
    <section id="home" className="pt-10 pb-16 sm:pt-16 sm:pb-20 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full -z-10 pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 bg-indigo-200/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 lg:p-14 text-white shadow-xl border border-indigo-800/40 relative overflow-hidden">
          {/* Subtle Grid Pattern Overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          ></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs sm:text-sm font-medium">
                <Sparkles className="w-4 h-4 text-indigo-300" />
                <span>
                  รหัสวิชา {courseInfo.code} • ภาคการศึกษา {courseInfo.semester}
                </span>
              </div>

              <div className="space-y-3">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  {courseInfo.titleTh}
                </h2>
                <p className="text-lg sm:text-xl font-medium text-indigo-300">
                  {courseInfo.titleEn}
                </p>
              </div>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                {courseInfo.description}
              </p>

              {/* Highlights / Tags */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                {courseInfo.highlights.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-white/10 text-slate-200 text-xs sm:text-sm border border-white/10"
                  >
                    ✓ {item}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={onExploreAssignments}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm sm:text-base transition-all shadow-lg shadow-indigo-950/50 cursor-pointer"
                >
                  <span>ดูงานที่ได้รับมอบหมาย</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <div className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 text-sm">
                  <GraduationCap className="w-5 h-5 text-indigo-400" />
                  <span>
                    ผู้สอน:{' '}
                    {courseInfo.instructor ? (
                      courseInfo.instructor
                    ) : (
                      <span className="inline-block w-36 border-b border-dashed border-slate-400/70 align-middle ml-1"></span>
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Stats Cards */}
            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 flex items-center justify-between hover:bg-white/15 transition-colors"
                >
                  <div>
                    <p className="text-xs sm:text-sm text-indigo-200 font-medium">{stat.label}</p>
                    <p className="text-2xl sm:text-3xl font-bold text-white mt-1">{stat.value}</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-300">
                    {stat.icon}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 4. CUSTOM COMPONENT: ProfileCard (ข้อมูลส่วนตัวผู้เรียน - Bio)
// ============================================================================
const ProfileCard = ({ student }) => {
  return (
    <section id="bio" className="py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-1">
            <User className="w-4 h-4" />
            <span>Student Profile</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
            ข้อมูลส่วนตัวผู้เรียน (Bio)
          </h3>
        </div>

        {/* Main Profile Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden">
          {/* Top Cover Banner */}
          <div className="h-32 sm:h-40 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 relative">
            <div className="absolute right-6 bottom-4 hidden sm:flex items-center gap-2 bg-black/25 backdrop-blur-xs text-white px-3.5 py-1.5 rounded-full text-xs font-medium">
              <Award className="w-4 h-4 text-amber-300" />
              <span>GPAX: {student.gpax}</span>
            </div>
          </div>

          <div className="px-6 sm:px-10 pb-10">
            {/* Avatar & Basic Info Header */}
            <div className="relative flex flex-col sm:flex-row sm:items-end justify-between -mt-14 sm:-mt-16 mb-8 gap-4">
              <div className="flex flex-col sm:flex-row sm:items-end gap-5">
                {/* Custom SVG / Stylized Avatar Placeholder */}
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-white p-1.5 shadow-lg border border-slate-100 shrink-0">
                  <div className="w-full h-full rounded-xl bg-gradient-to-br from-indigo-100 to-blue-50 flex flex-col items-center justify-center relative overflow-hidden">
                    <svg
                      viewBox="0 0 100 100"
                      className="w-24 h-24 text-indigo-600"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="50" cy="36" r="18" fill="currentColor" fillOpacity="0.85" />
                      <path
                        d="M20 86C20 69.4315 33.4315 56 50 56C66.5685 56 80 69.4315 80 86"
                        fill="currentColor"
                        fillOpacity="0.85"
                      />
                    </svg>
                    <span className="absolute bottom-1.5 text-[10px] font-bold tracking-wider uppercase text-indigo-800 bg-white/80 px-2 py-0.5 rounded-md">
                      Student
                    </span>
                  </div>
                </div>

                <div className="pt-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {student.fullName ? (
                      <h4 className="text-2xl font-bold text-slate-900">{student.fullName}</h4>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-400">ชื่อ-นามสกุล:</span>
                        <span className="inline-block w-48 sm:w-56 h-7 border-b-2 border-dashed border-slate-300"></span>
                      </div>
                    )}
                    <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200">
                      รหัสนักศึกษา: {student.studentId || '__________'}
                    </span>
                  </div>
                  <p className="text-slate-600 font-medium mt-1">
                    {student.major} • {student.faculty}
                  </p>
                  <p className="text-slate-400 text-sm mt-0.5">{student.university}</p>
                </div>
              </div>

              {/* Social / Contact Links */}
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${student.email}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-sm font-medium transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>อีเมล</span>
                </a>
                <a
                  href={student.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-800 text-slate-700 hover:text-white text-sm font-medium transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={student.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-blue-600 text-slate-700 hover:text-white text-sm font-medium transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Bio Details & Skills Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-slate-100">
              {/* About Me */}
              <div className="lg:col-span-6 space-y-4">
                <h5 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-1.5 h-5 bg-indigo-600 rounded-full"></span>
                  แนะนำตัวและเป้าหมายการเรียนรู้
                </h5>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  {student.bio}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-400 block">ชั้นปีการศึกษา</span>
                    <span className="text-sm font-bold text-slate-800 mt-0.5 block">
                      {student.year}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-400 block">กลุ่มเรียน (Section)</span>
                    <span className="text-sm font-bold text-slate-800 mt-0.5 block">
                      {student.section}
                    </span>
                  </div>
                </div>
              </div>

              {/* Skills using Custom Component <SkillBadge /> */}
              <div className="lg:col-span-6 space-y-4">
                <h5 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-1.5 h-5 bg-indigo-600 rounded-full"></span>
                  ทักษะทางด้านเทคโนโลยี (Technical Skills)
                </h5>
                <p className="text-xs text-slate-500">
                  * แสดงผลด้วย Custom Component <code className="text-indigo-600 font-mono">&lt;SkillBadge /&gt;</code>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {student.skills.map((skill, idx) => (
                    <SkillBadge
                      key={idx}
                      name={skill.name}
                      level={skill.level}
                      category={skill.category}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 5. CUSTOM COMPONENT: AssignmentCard (การ์ดแสดงรายละเอียดงานแต่ละชิ้น)
// ============================================================================
const AssignmentCard = ({ assignment, onSelectAssignment }) => {
  // กำหนดรูปแบบ Badge สถานะงาน
  const getStatusBadge = (status) => {
    switch (status) {
      case 'submitted':
        return {
          label: 'ส่งแล้ว',
          icon: CheckCircle2,
          classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        };
      case 'in-progress':
        return {
          label: 'กำลังดำเนินการ',
          icon: Clock,
          classes: 'bg-amber-50 text-amber-700 border-amber-200',
        };
      case 'pending':
      default:
        return {
          label: 'รอดำเนินการ',
          icon: AlertCircle,
          classes: 'bg-slate-100 text-slate-600 border-slate-200',
        };
    }
  };

  const statusInfo = getStatusBadge(assignment.status);
  const StatusIcon = statusInfo.icon;

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all duration-200 flex flex-col justify-between">
      <div>
        {/* Card Header: Week/Number & Status Badge */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
            {assignment.code}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${statusInfo.classes}`}
          >
            <StatusIcon className="w-3.5 h-3.5" />
            {statusInfo.label}
          </span>
        </div>

        {/* Title & Description */}
        <h4 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-2">
          {assignment.title}
        </h4>
        <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-4">
          {assignment.description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {assignment.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer: Due Date, Score & Action Button */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>กำหนดส่ง: {assignment.dueDate}</span>
          </div>
          {assignment.score && (
            <div className="text-xs font-semibold text-emerald-600">
              คะแนนที่ได้: {assignment.score}
            </div>
          )}
        </div>

        <button
          onClick={() => onSelectAssignment(assignment)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <span>รายละเอียด</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// 6. CUSTOM COMPONENT: ComponentArchitectureModal (หน้าต่างแสดงโครงสร้าง Component)
// ============================================================================
const ComponentArchitectureModal = ({ isOpen, onClose }) => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  if (!isOpen) return null;

  const componentsList = [
    {
      name: '1. <Navbar />',
      role: 'แถบเมนูนำทางหลัก (Navigation Bar)',
      props: 'activeSection, onNavigate, onOpenArchitecture',
      description: 'จัดการการสลับหน้า/เลื่อนไปยังส่วน Home, Bio, Assignment รองรับทั้งหน้าจอ Desktop และ Mobile Drawer',
    },
    {
      name: '2. <HeroSection />',
      role: 'ส่วนต้อนรับรายวิชา (Home Banner)',
      props: 'courseInfo, stats, onExploreAssignments',
      description: 'แสดงชื่อรายวิชา รหัสวิชา คำอธิบาย จุดเด่น และสถิติความคืบหน้าของการเรียน',
    },
    {
      name: '3. <ProfileCard /> & <SkillBadge />',
      role: 'การ์ดข้อมูลนักศึกษาและป้ายทักษะ (Bio)',
      props: 'student (ProfileCard) | name, level, category (SkillBadge)',
      description: 'แสดงประวัติส่วนตัว ช่องทางติดต่อ และเรียกใช้ Custom Component ย่อย <SkillBadge /> เพื่อแสดงทักษะแยกตามสีหมวดหมู่',
    },
    {
      name: '4. <AssignmentCard />',
      role: 'การ์ดแสดงรายการงานที่ได้รับมอบหมาย',
      props: 'assignment, onSelectAssignment',
      description: 'รับข้อมูลงานแต่ละชิ้นมาแสดงผล พร้อมสถานะสีอัตโนมัติ (ส่งแล้ว/กำลังทำ/รอดำเนินการ) และปุ่มเปิดดูรายละเอียด/ส่งงาน',
    },
  ];

  const sampleCode = `// ตัวอย่างการประกอบ Custom Components ใน Appหลัก
<Navbar activeSection={activeTab} onNavigate={scrollToSection} />
<main>
  <HeroSection courseInfo={COURSE_DATA} stats={STATS_DATA} />
  <ProfileCard student={STUDENT_DATA} />
  <section id="assignment">
    {filteredAssignments.map(item => (
      <AssignmentCard key={item.id} assignment={item} onSelectAssignment={setSelected} />
    ))}
  </section>
</main>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sampleCode);
    setCopiedIndex(1);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-900">
                สถาปัตยกรรม Custom Components
              </h4>
              <p className="text-xs text-slate-500">
                สรุปการออกแบบ Component ที่สร้างขึ้นเองในโปรเจกต์นี้ (รวม 5 Components)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-5 space-y-4">
          {componentsList.map((comp, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-sm font-bold text-indigo-700">{comp.name}</span>
                <span className="text-xs font-medium text-slate-500 bg-white px-2.5 py-0.5 rounded-md border border-slate-200">
                  {comp.role}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">{comp.description}</p>
              <div className="text-xs font-mono text-slate-500 pt-1">
                <span className="font-semibold text-slate-700">Props:</span> {comp.props}
              </div>
            </div>
          ))}

          {/* Code Snippet Preview */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-indigo-600" />
                ตัวอย่างการเรียกใช้งานใน App Component
              </span>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800"
              >
                {copiedIndex === 1 ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> คัดลอกแล้ว
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> คัดลอกโค้ด
                  </>
                )}
              </button>
            </div>
            <pre className="bg-slate-900 text-slate-100 p-4 rounded-2xl text-xs font-mono overflow-x-auto leading-relaxed">
              {sampleCode}
            </pre>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            เข้าใจแล้ว
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // ข้อมูลรายวิชา (Home)
  const courseData = {
    code: 'CS-304',
    semester: '2/2569',
    titleTh: 'การพัฒนาเว็บแอปพลิเคชันสมัยใหม่',
    titleEn: 'Modern Web Application Development',
    instructor: '',
    description:
      'ศึกษาหลักการออกแบบและพัฒนาเว็บแอปพลิเคชันแบบ Full-Stack เน้นการสร้างส่วนติดต่อผู้ใช้แบบ Component-Based Architecture ด้วย React การจัดการ State การเชื่อมต่อ RESTful API และหลักการออกแบบที่รองรับทุกขนาดหน้าจอ (Responsive Web Design)',
    highlights: [
      'Component-Based UI',
      'Responsive Design',
      'State & Hooks',
      'REST API Integration',
    ],
  };

  // ข้อมูลนักศึกษา (Bio)
  const studentData = {
    fullName: '',
    studentId: '',
    major: 'สาขาวิชาวิทยาการคอมพิวเตอร์',
    faculty: 'คณะวิทยาศาสตร์และเทคโนโลยี',
    university: 'มหาวิทยาลัยเทคโนโลยีราชมงคล',
    year: 'ชั้นปีที่ 3',
    section: 'Sec 01 (วันจันทร์ 09:00 - 12:00 น.)',
    gpax: '3.78',
    email: 'student@example.ac.th',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    bio: 'นักศึกษาชั้นปีที่ 3 ที่มีความหลงใหลในการพัฒนาเว็บแอปพลิเคชันและการออกแบบประสบการณ์ผู้ใช้ (UX/UI) มีความสนใจเป็นพิเศษในการเขียนโค้ดที่สะอาด เป็นระเบียบ และสามารถนำกลับมาใช้ซ้ำได้ (Reusable Components) ปัจจุบันกำลังฝึกฝนการพัฒนาเว็บด้วย React และ Tailwind CSS เพื่อเตรียมความพร้อมสู่สายงาน Frontend Developer',
    skills: [
      { name: 'React.js', level: 'Advanced', category: 'Frontend' },
      { name: 'JavaScript (ES6+)', level: 'Advanced', category: 'Frontend' },
      { name: 'Tailwind CSS', level: 'Advanced', category: 'Frontend' },
      { name: 'HTML5 & CSS3', level: 'Expert', category: 'Frontend' },
      { name: 'Node.js & Express', level: 'Intermediate', category: 'Backend' },
      { name: 'MySQL / MongoDB', level: 'Intermediate', category: 'Backend' },
      { name: 'Git & GitHub', level: 'Advanced', category: 'Tools' },
      { name: 'Figma UI Design', level: 'Intermediate', category: 'Tools' },
    ],
  };

  // ข้อมูลรายการงานที่ได้รับมอบหมาย (Assignments)
  const initialAssignments = [
    {
      id: 1,
      code: 'Assignment 01',
      title: 'Semantic HTML5 & Responsive Portfolio Layout',
      description:
        'ออกแบบและพัฒนาโครงสร้างหน้าเว็บแนะนำตัวโดยใช้ Semantic HTML5 และจัดวางเลย์เอาต์ด้วย CSS Flexbox/Grid ให้รองรับการแสดงผลทั้งบนสมาร์ทโฟน แท็บเล็ต และเดสก์ท็อป',
      dueDate: '15 พ.ย. 2569',
      status: 'submitted',
      score: '10 / 10 คะแนน',
      tags: ['HTML5', 'CSS3', 'Responsive'],
      submissionUrl: 'https://github.com/thanaphat-dev/cs304-lab01',
      feedback: 'โครงสร้างโค้ดสะอาด เลือกใช้ Semantic Tag ได้ถูกต้องและรองรับหน้าจอมือถือได้ดีมาก',
    },
    {
      id: 2,
      code: 'Assignment 02',
      title: 'Interactive Task Manager ด้วย Vanilla JavaScript',
      description:
        'สร้างเว็บแอปพลิเคชันจัดการรายการสิ่งที่ต้องทำ (To-Do List) ที่สามารถเพิ่ม ลบ แก้ไข กรองสถานะ และบันทึกข้อมูลลงใน LocalStorage ของเบราว์เซอร์ได้',
      dueDate: '29 พ.ย. 2569',
      status: 'submitted',
      score: '10 / 10 คะแนน',
      tags: ['JavaScript', 'DOM', 'LocalStorage'],
      submissionUrl: 'https://github.com/thanaphat-dev/cs304-lab02',
      feedback: 'จัดการ Event และ LocalStorage ได้ครบถ้วน UI ใช้งานง่าย',
    },
    {
      id: 3,
      code: 'Assignment 03',
      title: 'Course Profile Webpage & Custom React Components',
      description:
        'พัฒนาหน้าเว็บโปรไฟล์ของรายวิชาที่ประกอบด้วยส่วน Home, Bio และ Assignment โดยออกแบบและแยกโครงสร้างเป็น Custom Components ของตนเองอย่างน้อย 2 รายการขึ้นไป',
      dueDate: '15 ธ.ค. 2569',
      status: 'in-progress',
      score: null,
      tags: ['React', 'Custom Components', 'Tailwind CSS'],
      submissionUrl: '',
      feedback: '',
    },
    {
      id: 4,
      code: 'Assignment 04',
      title: 'Weather & News Dashboard (RESTful API Integration)',
      description:
        'พัฒนาหน้าแดชบอร์ดดึงข้อมูลพยากรณ์อากาศและข่าวสารแบบเรียลไทม์จาก Public API มาแสดงผล พร้อมระบบค้นหาตามชื่อจังหวัดและการจัดการ Loading / Error State',
      dueDate: '28 ธ.ค. 2569',
      status: 'pending',
      score: null,
      tags: ['React Hooks', 'Fetch API', 'Async/Await'],
      submissionUrl: '',
      feedback: '',
    },
    {
      id: 5,
      code: 'Final Project',
      title: 'ระบบจองห้องประชุมออนไลน์ (Full-Stack Web App)',
      description:
        'โปรเจกต์จบรายวิชา พัฒนาระบบจองห้องประชุมและอุปกรณ์สำหรับนักศึกษา มีระบบยืนยันตัวตน ปฏิทินตรวจสอบเวลาว่าง และหน้าแดชบอร์ดสำหรับผู้ดูแลระบบ',
      dueDate: '18 ม.ค. 2570',
      status: 'pending',
      score: null,
      tags: ['React', 'Node.js', 'Database', 'Full-Stack'],
      submissionUrl: '',
      feedback: '',
    },
  ];

  // States
  const [activeSection, setActiveSection] = useState('home');
  const [assignments, setAssignments] = useState(initialAssignments);
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submissionLinkInput, setSubmissionLinkInput] = useState('');
  const [isArchModalOpen, setIsArchModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // คำนวณสถิติสำหรับหน้า Home
  const submittedCount = assignments.filter((a) => a.status === 'submitted').length;
  const statsData = [
    {
      label: 'งานที่ส่งแล้วทั้งหมด',
      value: `${submittedCount} / ${assignments.length}`,
      icon: <CheckCircle2 className="w-6 h-6" />,
    },
    {
      label: 'Custom Components',
      value: '5 รายการ',
      icon: <Layers className="w-6 h-6" />,
    },
  ];

  // กรองรายการงานตามสถานะ
  const filteredAssignments = assignments.filter((item) => {
    if (filterStatus === 'all') return true;
    return item.status === filterStatus;
  });

  // ฟังก์ชันเลื่อนไปยัง Section ที่เลือกอย่างนุ่มนวล
  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -72;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // ตรวจจับการ Scroll เพื่ออัปเดตเมนู Active อัตโนมัติ
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = ['home', 'bio', 'assignment'];
      const scrollPosition = window.scrollY + 180;

      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  // เปิด Modal รายละเอียดงาน
  const handleOpenAssignmentModal = (assignment) => {
    setSelectedAssignment(assignment);
    setSubmissionLinkInput(assignment.submissionUrl || '');
  };

  // จำลองการส่งงานใน Modal
  const handleSubmitAssignment = (e) => {
    e.preventDefault();
    if (!submissionLinkInput.trim()) return;

    const updated = assignments.map((item) =>
      item.id === selectedAssignment.id
        ? {
            ...item,
            status: 'submitted',
            submissionUrl: submissionLinkInput.trim(),
            score: item.score || 'รอตรวจให้คะแนน',
          }
        : item
    );

    setAssignments(updated);
    setSelectedAssignment(null);
    showToast(`ส่งงาน "${selectedAssignment.code}" เรียบร้อยแล้ว!`);
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-800">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-slate-700 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Custom Component 1: Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenArchitecture={() => setIsArchModalOpen(true)}
      />

      {/* Main Content */}
      <main>
        {/* Custom Component 2: HeroSection (Home) */}
        <HeroSection
          courseInfo={courseData}
          stats={statsData}
          onExploreAssignments={() => handleNavigate('assignment')}
        />

        {/* Custom Component 3 & 4: ProfileCard + SkillBadge (Bio) */}
        <ProfileCard student={studentData} />

        {/* Section 3: Assignment */}
        <section id="assignment" className="py-12 sm:py-16 pb-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header & Filter Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-1">
                  <FileText className="w-4 h-4" />
                  <span>Coursework & Labs</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  งานที่ได้รับมอบหมาย (Assignment)
                </h3>
                <p className="text-slate-500 text-sm mt-1">
                  แสดงรายการชิ้นงานทั้งหมดด้วย Custom Component{' '}
                  <code className="text-indigo-600 font-mono">&lt;AssignmentCard /&gt;</code>
                </p>
              </div>

              {/* Filter Buttons */}
              <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-2xs">
                <span className="pl-2.5 pr-1 text-slate-400 hidden sm:inline-flex items-center">
                  <Filter className="w-4 h-4" />
                </span>
                {[
                  { key: 'all', label: `ทั้งหมด (${assignments.length})` },
                  {
                    key: 'submitted',
                    label: `ส่งแล้ว (${assignments.filter((a) => a.status === 'submitted').length})`,
                  },
                  {
                    key: 'in-progress',
                    label: `กำลังทำ (${assignments.filter((a) => a.status === 'in-progress').length})`,
                  },
                  {
                    key: 'pending',
                    label: `รอดำเนินการ (${assignments.filter((a) => a.status === 'pending').length})`,
                  },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setFilterStatus(tab.key)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      filterStatus === tab.key
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Assignments Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAssignments.map((assignment) => (
                <AssignmentCard
                  key={assignment.id}
                  assignment={assignment}
                  onSelectAssignment={handleOpenAssignmentModal}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-indigo-600" />
            <span>
              <strong>{courseData.code}</strong> {courseData.titleTh} • ภาคการศึกษา {courseData.semester}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsArchModalOpen(true)}
              className="text-indigo-600 hover:underline font-medium cursor-pointer"
            >
              ดูโครงสร้าง Custom Components
            </button>
            <span>•</span>
            <span>
              จัดทำโดย{' '}
              {studentData.fullName ? (
                studentData.fullName
              ) : (
                <span className="inline-block w-32 border-b border-dashed border-slate-400 align-middle ml-1"></span>
              )}
            </span>
          </div>
        </div>
      </footer>

      {/* Assignment Detail & Submission Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                  {selectedAssignment.code}
                </span>
                <h4 className="text-xl font-bold text-slate-900 mt-2">
                  {selectedAssignment.title}
                </h4>
              </div>
              <button
                onClick={() => setSelectedAssignment(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {selectedAssignment.description}
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">กำหนดส่ง:</span>
                <span className="font-semibold text-slate-800">{selectedAssignment.dueDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">สถานะปัจจุบัน:</span>
                <span className="font-semibold text-indigo-600">
                  {selectedAssignment.status === 'submitted'
                    ? 'ส่งงานแล้ว'
                    : selectedAssignment.status === 'in-progress'
                    ? 'กำลังดำเนินการ'
                    : 'รอดำเนินการ'}
                </span>
              </div>
              {selectedAssignment.score && (
                <div className="flex justify-between">
                  <span className="text-slate-500">ผลการประเมิน:</span>
                  <span className="font-semibold text-emerald-600">{selectedAssignment.score}</span>
                </div>
              )}
            </div>

            {selectedAssignment.feedback && (
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 text-xs sm:text-sm text-emerald-900">
                <span className="font-bold block mb-1">ข้อเสนอแนะจากอาจารย์ผู้สอน:</span>
                {selectedAssignment.feedback}
              </div>
            )}

            {/* Submission Form */}
            <form onSubmit={handleSubmitAssignment} className="space-y-3 pt-2 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                ลิงก์ส่งงาน (GitHub Repository / Live Demo URL)
              </label>
              <input
                type="url"
                required
                placeholder="https://github.com/username/repository"
                value={submissionLinkInput}
                onChange={(e) => setSubmissionLinkInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedAssignment(null)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  ปิดหน้าต่าง
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{selectedAssignment.status === 'submitted' ? 'อัปเดตลิงก์ส่งงาน' : 'บันทึกการส่งงาน'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Custom Component Architecture Guide Modal */}
      <ComponentArchitectureModal
        isOpen={isArchModalOpen}
        onClose={() => setIsArchModalOpen(false)}
      />
    </div>
  );
}