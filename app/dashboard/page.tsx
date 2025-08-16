import Link from "next/link";
import { ArrowRight, FileText, MessageSquare, Target } from "lucide-react";

const StatCard = ({ icon: Icon, title, value, detail, link, linkText }: { icon: React.ElementType, title: string, value: string, detail: string, link: string, linkText: string }) => (
  <div className="bg-white rounded-lg shadow p-6">
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <Icon className="h-5 w-5 text-gray-400" />
    </div>
    <p className="text-2xl font-bold">{value}</p>
    <p className="text-xs text-gray-500 mb-4">{detail}</p>
    <Link href={link} className="text-sm font-medium text-blue-600 hover:underline flex items-center">
      {linkText} <ArrowRight className="h-4 w-4 ml-1" />
    </Link>
  </div>
);

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, Jaskirat!</h1>
        <p className="text-gray-500">Here's a summary of your application and progress.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white rounded-lg shadow p-6 lg:col-span-1">
             <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-500">Application Status</h3>
                <Target className="h-5 w-5 text-gray-400" />
            </div>
            <p className="text-2xl font-bold">In Progress</p>
            <p className="text-xs text-gray-500 mb-4">Canada Student Visa</p>
            
            <div className="w-full bg-gray-200 rounded-full h-2.5 my-2">
                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: "66%" }}></div>
            </div>
            <p className="text-sm text-gray-500 mb-4 text-right">66% Complete</p>

             <Link href="/dashboard/file-status" className="text-sm font-medium text-blue-600 hover:underline flex items-center">
                View Details <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
        </div>
        <StatCard 
          icon={FileText}
          title="Latest IELTS Mock"
          value="Overall 7.5"
          detail="Taken on 15th July 2024"
          link="/dashboard/results"
          linkText="View All Results"
        />
        <StatCard 
          icon={MessageSquare}
          title="Unread Messages"
          value="2"
          detail="From your case officer"
          link="#"
          linkText="Go to Inbox"
        />
      </div>

       <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-bold text-lg mb-4">Next Steps</h3>
            <ul className="space-y-4">
                <li className="flex items-center gap-4">
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">1</div>
                    <div>
                        <p className="font-semibold">Submit Financial Documents</p>
                        <p className="text-sm text-gray-500">Deadline: 30th July 2024</p>
                    </div>
                </li>
                 <li className="flex items-center gap-4">
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">2</div>
                    <div>
                        <p className="font-semibold">Schedule Visa Interview</p>
                        <p className="text-sm text-gray-500">Awaiting invitation from the consulate.</p>
                    </div>
                </li>
            </ul>
        </div>
    </div>
  );
}
