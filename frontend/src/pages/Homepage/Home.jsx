import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import RoleSection from "../../components/RoleSection";
import {
  Users,
  BookOpen,
  UserStar,
  ChevronRight,
  Calendar,
  FileText,
  Video,
  MessageCircle
} from "lucide-react";

const Home = () => {
  const arr = [
    {
      image: <Users />,
      heading: "Student Portal",
      subHeading: "Access grades, attendance, and course materials in one place",
      operations: ["View enrolled subjects", "Check marks", "Track attendance", "Access notices"],
    },
    {
      image: <BookOpen />,
      heading: "Faculty Portal",
      subHeading: "Manage classes, upload materials, mark attendance, and grade assignments",
      operations: ["Manage subjects", "Upload marks", "Share materials", "Track progress"],
    },
    {
      image: <UserStar />,
      heading: "Admin Portal",
      subHeading: "Full administrative control over institutional operations",
      operations: ["Manage records", "Fee management", "Track payments", "Publish notices"],
    },
  ];

  const quickActions = [
    { icon: Calendar, label: "View Schedule", color: "from-purple-500 to-purple-600", stats: "8 classes" },
    { icon: FileText, label: "Assignments", color: "from-purple-500 to-purple-600", stats: "5 pending" },
    { icon: Video, label: "Live Classes", color: "from-purple-500 to-purple-600", stats: "2 ongoing" },
    { icon: MessageCircle, label: "Messages", color: "from-purple-500 to-purple-600", stats: "12 unread" },
  ];

  const stats = [
    { label: "Active Students", value: "15,847", icon: Users },
    { label: "Course Catalog", value: "680+", icon: BookOpen },
    { label: "Expert Faculty", value: "1,200+", icon: BookOpen },
    { label: "Success Rate", value: "96.8%", icon: Users },
  ];

  return (
    <>
      <Navbar />

      <div className="min-h-screen mt-20 bg-gray-50">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white">
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-gray-900">
              Your Gateway to{" "}
              <span className="block mt-2 text-purple-600">Academic Excellence</span>
            </h1>

            <p className="text-base md:text-lg text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
              Experience the future of education with UniPortal — designed to empower students, streamline learning, and unlock your institution’s full potential.
            </p>

            <div className="relative">
              <div className="max-w-3xl mx-auto">
                <div className="bg-gray-100 rounded-2xl shadow-lg p-2 transform hover:scale-105 transition-transform duration-300">
                  <img
                    src="https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Dashboard Preview"
                    className="w-full h-80 md:h-96 object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="group text-center bg-gray-50 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100"
                  >
                    <div className="bg-purple-100 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                      <Icon className="h-7 w-7 text-purple-600" />
                    </div>
                    <div className="text-3xl font-black text-gray-900 mb-1">{stat.value}</div>
                    <div className="text-gray-600 font-semibold">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quick Access Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-3">Everything You Need</h2>
              <p className="text-base text-gray-700 max-w-2xl mx-auto">
                Access your most important features with a single click
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <button
                    key={index}
                    className="group relative bg-gray-50 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
                    <div className={`relative bg-gradient-to-br ${action.color} w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform shadow-lg`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <p className="text-gray-900 font-bold text-lg mb-1">{action.label}</p>
                    <p className="text-gray-500 text-sm font-semibold">{action.stats}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default Home;
