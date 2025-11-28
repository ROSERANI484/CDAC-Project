import React from 'react';
import Footer from '../Footer/Footer';
import Navbar from '../Navbar/Navbar';

export default function About() {
    const team = [
        {
            name: 'Agrima Singh',
            // role: 'Frontend Developer',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIR173odVze9qXm2jR1JaFCZscqSfOY-nAvA&s',
        },
        {
            name: 'Deepak Kumar Singh',
            // role: 'Backend Developer',
            image: 'https://easy-peasy.ai/cdn-cgi/image/quality=80,format=auto,width=700/https://media.easy-peasy.ai/2aeb072f-e67a-436e-8c7d-dd1d51782a7e/57e39569-c934-433e-bcec-6f3e16f53779.png',
        },
        {
            name: 'Rose Rani',
            // role: 'UI/UX Designer',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvIAQjQvOvvJFjIo2yLWpVkflSRJZqaYbZWA&s',
        },
    ];

    return (
        <>
        {/* Navbar */ }
         <Navbar />
        <div className="flex flex-col min-h-screen bg-gray-50">
            <div className="flex-grow pt-28 px-4 sm:px-6 lg:px-8">
                {/* Heading */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-purple-600 mb-4">
                        About UniPortal
                    </h1>
                    <p className="text-gray-700 max-w-2xl mx-auto">
                        UniPortal is a modern university dashboard designed to empower students and faculty.
                        Manage courses, schedules, assignments, and live classes all in one place for a seamless academic experience.
                    </p>
                </div>

                {/* Team Section */}
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-purple-600 mb-8 text-center">
                        Meet Our Team
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
                        {team.map((member, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center min-h-[250px]"
                            >
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-32 h-32 rounded-full object-cover mb-4"
                                />
                                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                                {/* <p className="text-gray-600">{member.role}</p> */}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <Footer />
        </div>
        </>
    );
}
