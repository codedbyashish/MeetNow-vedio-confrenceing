import React from "react";
import { PlusIcon, ShieldIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
function Dashboard() {
  const user = dummyUser;
  const useName = user.fullName;
  const userEmail = user.primaryEmailAddress.emailAddress;
  const naviagte = useNavigate();
  const [isCreating, setIsCreating] = useState(false);
  const [Currentime, setCurrentime] = useState(new Date());
  const stats = dummyStats;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  },[]);

  const handleCreateMeeting = () => {

  }
  const handleJoinMeeting = () => {
    
  }
  return (
    <div className='flex min-h-screen w-full flex-col items-center justify-center bg-[url("/dashboard_bg.png")] bg-cover bg-center bg-no-repeat px-4 py-8 font-sans text-slate-800 md:px-8 lg:px-16'>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* left cols */}
        <div className="flex flex-col space-y-8 lg:col-span-7">
          <div className="space-y-5">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-1.5 text-sm font-medium text-slate-700 shadow-sm backdrop-blur">
              <ShieldIcon size={16} className="text-indigo-600" />
              End-to-End Encrypted Conversations
            </div>

            <h1 className="text-4xl  leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
              Secure and Private Communication Platform
              <span className="mt-2 block bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
                Built for Privacy-Conscious Teams
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
              Host high-quality video meetings with crystal-clear audio,
              seamless screen sharing, and ultra-low latency. Connect instantly
              and collaborate with confidence.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button className="rounded-full bg-indigo-600 px-6 py-3 text-white shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                <PlusIcon className="h-5 w-5" />
                <span className="ml-2"></span>
              </button>
            </div>
          </div>
        </div>

        {/* right cols */}
        <div className="lg:col-span-5"></div>
      </div>
    </div>
  );
}

export default Dashboard;
