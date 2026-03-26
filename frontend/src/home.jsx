import { Link } from 'react-router-dom';
import { Calendar, Heart, User, ArrowRight, Clock, Stethoscope, Shield, Sparkles } from 'lucide-react';

function Home() {
  const userAuth = JSON.parse(localStorage.getItem('userAuth') || '{}');
  const firstName = userAuth.firstName || 'Resident';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const quickActions = [
    {
      title: 'Book Appointment',
      description: 'Schedule a visit with our health center team for checkups, vaccinations, and more.',
      icon: Calendar,
      href: '/appointment',
      color: 'from-blue-500 to-blue-600',
      bgLight: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Browse Services',
      description: 'Explore all the health services available at your barangay health center.',
      icon: Heart,
      href: '/services',
      color: 'from-rose-500 to-rose-600',
      bgLight: 'bg-rose-50',
      textColor: 'text-rose-600'
    },
    {
      title: 'My Profile',
      description: 'View and update your personal information, preferences, and account settings.',
      icon: User,
      href: '/profile',
      color: 'from-violet-500 to-violet-600',
      bgLight: 'bg-violet-50',
      textColor: 'text-violet-600'
    }
  ];

  const healthTips = [
    { title: 'Stay Hydrated', description: 'Drink at least 8 glasses of water daily.', icon: Sparkles },
    { title: 'Regular Checkups', description: 'Visit the health center at least once a year.', icon: Stethoscope },
    { title: 'Get Vaccinated', description: 'Keep your immunizations up to date.', icon: Shield }
  ];

  const operatingHours = [
    { day: 'Monday - Friday', hours: '8:00 AM - 5:00 PM' },
    { day: 'Saturday', hours: '8:00 AM - 12:00 PM' },
    { day: 'Sunday', hours: 'Closed' }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Welcome Hero */}
      <div className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 via-primary-700 to-blue-800 p-6 sm:p-8 text-white">
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/5"></div>
        <div className="absolute -right-4 bottom-0 h-32 w-32 rounded-full bg-white/5"></div>
        <div className="relative">
          <p className="text-sm font-medium text-primary-200 mb-1">{getGreeting()},</p>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">{firstName}!</h1>
          <p className="text-primary-100 text-sm sm:text-base max-w-lg">
            Welcome to your Barangay Health Center portal. Book appointments, browse services, and manage your health information.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/appointment" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-primary-700 shadow-lg shadow-primary-900/20 hover:bg-primary-50 transition-colors">
              <Calendar className="h-4 w-4" />
              Book Appointment
            </Link>
            <Link to="/services" className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors">
              View Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {quickActions.map((action, i) => (
          <Link
            key={i}
            to={action.href}
            className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200/60 p-6 hover:shadow-lg hover:border-gray-300/60 transition-all"
          >
            <div className={`inline-flex items-center justify-center h-12 w-12 rounded-xl ${action.bgLight} mb-4`}>
              <action.icon className={`h-6 w-6 ${action.textColor}`} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1.5">{action.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{action.description}</p>
            <div className={`mt-4 inline-flex items-center gap-1.5 text-sm font-medium ${action.textColor} group-hover:gap-2.5 transition-all`}>
              Go to {action.title.toLowerCase()}
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Health Tips */}
        <div className="lg:col-span-2 rounded-2xl bg-white border border-gray-200/60 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Health Reminders</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {healthTips.map((tip, i) => (
              <div key={i} className="rounded-xl bg-gray-50 border border-gray-100 p-4">
                <div className="h-9 w-9 rounded-lg bg-primary-100 flex items-center justify-center mb-3">
                  <tip.icon className="h-4 w-4 text-primary-600" />
                </div>
                <h4 className="text-sm font-semibold text-gray-900 mb-1">{tip.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Operating Hours */}
        <div className="rounded-2xl bg-white border border-gray-200/60 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-gray-900">Operating Hours</h2>
          </div>
          <div className="space-y-3">
            {operatingHours.map((schedule, i) => (
              <div key={i} className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-0">
                <span className="text-sm text-gray-700 font-medium">{schedule.day}</span>
                <span className={`text-sm font-semibold ${schedule.hours === 'Closed' ? 'text-red-500' : 'text-gray-900'}`}>
                  {schedule.hours}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-green-50 border border-green-100 p-3">
            <p className="text-xs font-semibold text-green-700">Open Now</p>
            <p className="text-[11px] text-green-600 mt-0.5">Walk-ins and appointments welcome</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
