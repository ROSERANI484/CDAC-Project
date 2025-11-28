// import { Facebook, Twitter, Linkedin } from 'lucide-react';

// export default function Footer() {
//     return (
//         <footer className="bg-purple-900 text-gray-200 py-16">


//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">

//                 {/* About */}
//                 <div>
//                     <h3 className="text-xl font-bold text-white mb-4">UniPortal</h3>
//                     <p className="text-gray-300">
//                         Empowering students and faculty with a seamless academic experience. Manage courses, schedules, and collaborations all in one place.
//                     </p>
//                 </div>

//                 {/* Quick Links */}
//                 <div>
//                     <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
//                     <ul className="space-y-2">
//                         <li><a href="#" className="hover:text-purple-300 transition-colors">Dashboard</a></li>
//                         <li><a href="#" className="hover:text-purple-300 transition-colors">Courses</a></li>
//                         <li><a href="#" className="hover:text-purple-300 transition-colors">Assignments</a></li>
//                         <li><a href="#" className="hover:text-purple-300 transition-colors">Schedule</a></li>
//                         <li><a href="#" className="hover:text-purple-300 transition-colors">Live Classes</a></li>
//                     </ul>
//                 </div>

//                 {/* Resources */}
//                 <div>
//                     <h3 className="text-xl font-bold text-white mb-4">Resources</h3>
//                     <ul className="space-y-2">
//                         <li><a href="#" className="hover:text-purple-300 transition-colors">Support</a></li>
//                         <li><a href="#" className="hover:text-purple-300 transition-colors">FAQs</a></li>
//                         <li><a href="#" className="hover:text-purple-300 transition-colors">Privacy Policy</a></li>
//                         <li><a href="#" className="hover:text-purple-300 transition-colors">Terms of Use</a></li>
//                     </ul>
//                 </div>

//                 {/* Contact */}
//                 <div>
//                     <h3 className="text-xl font-bold text-white mb-4">Contact Us</h3>
//                     <p className="text-gray-300 mb-2">123 University Road, City, Country</p>
//                     <p className="text-gray-300 mb-2">Email: support@uniportal.com</p>
//                     <p className="text-gray-300">Phone: +91 98765 43210</p>
//                     <div className="flex space-x-4 mt-4">
//                         <a href="#" className="hover:text-purple-300 transition-colors"><Facebook className="h-5 w-5" /></a>
//                         <a href="#" className="hover:text-purple-300 transition-colors"><Twitter className="h-5 w-5" /></a>
//                         <a href="#" className="hover:text-purple-300 transition-colors"><Linkedin className="h-5 w-5" /></a>
//                     </div>
//                 </div>

//             </div>

//             <div className="mt-12 border-t border-purple-700 pt-6 text-center text-gray-400 text-sm">
//                 &copy; {new Date().getFullYear()} UniPortal. All rights reserved.
//             </div>
//         </footer>
//     );
// }

import { Facebook, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-gray-700 text-gray-200 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* About */}
                <div>
                    <h3 className="text-xl font-bold text-white mb-4">UniPortal</h3>
                    <p className="text-gray-300">
                        Empowering students and faculty with a seamless academic experience. Manage courses, schedules, and collaborations all in one place.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-white transition-colors">Dashboard</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Courses</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Assignments</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Schedule</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Live Classes</a></li>
                    </ul>
                </div>

                {/* Resources */}
                <div>
                    <h3 className="text-xl font-bold text-white mb-4">Resources</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-xl font-bold text-white mb-4">Contact Us</h3>
                    <p className="text-gray-300 mb-2">123 University Road, City, Country</p>
                    <p className="text-gray-300 mb-2">Email: support@uniportal.com</p>
                    <p className="text-gray-300">Phone: +91 98765 43210</p>
                    <div className="flex space-x-4 mt-4">
                        <a href="#" className="hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
                        <a href="#" className="hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
                        <a href="#" className="hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
                    </div>
                </div>
            </div>

            <div className="mt-12 border-t border-gray-600 pt-6 text-center text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} UniPortal. All rights reserved.
            </div>
        </footer>
    );
}


