import Header from "./Header";
import Sidebar from "./sidebar";

export default function FacultyLayout({ children, userData }) {
   console.log("userData in facultyLayout",userData);
    return (
        <div>
            {/* Centered white card */}
            <div className="bg-gray-200 shadow-2xl w-43 flex gap-6 mx-auto overflow-hidden">

                {/* Sidebar left */}
                {/* <Sidebar /> */}
                
                {/* Right content */}
                <div className="flex-1 flex flex-col min-h-screen bg-gray">
                    <Header  id={userData._id}  />
                    <main className="flex-1 p-6 md:p-10">
                        {children}                        
                    </main>     
                </div>


            </div>
        </div>
    );
}


