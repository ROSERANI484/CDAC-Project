import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AdminLayout({ children,userData}) {
    return (
        <div>
            {/* Centered white card */}
            <div className="bg-gray-100 shadow-2xl w-43 flex gap-6 mx-auto overflow-hidden ">    
                {/* Sidebar left */}
                {/* <Sidebar /> */}

                {/* Right content: Header + Main */}
                <div className="flex-1 flex flex-col">
                    <Header id={userData?._id}/>
                    <main className="flex-1 p-6 md:p-10">
                        {children}
                    </main>
                </div>

            </div>
        </div>
    );
}

