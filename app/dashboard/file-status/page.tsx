import { CheckCircle2, CircleDot, Circle } from "lucide-react";

const timelineEvents = [
  {
    status: "completed",
    title: "College Application Submitted",
    date: "April 10, 2024",
    description: "Applied to Sheridan College, Brampton campus for admission.",
  },
  {
    status: "completed",
    title: "Offer Letter Received",
    date: "April 20, 2024",
    description:
      "Received the official offer letter from Sheridan College, Brampton.",
  },
  {
    status: "completed",
    title: "Tuition Fees Paid",
    date: "April 25, 2024",
    description:
      "First semester tuition fees have been successfully paid to Sheridan College.",
  },
  {
    status: "completed",
    title: "GIC Account Setup",
    date: "May 02, 2024",
    description:
      "GIC (Guaranteed Investment Certificate) account opened and funded as required for study permit.",
  },
  {
    status: "completed",
    title: "Medical Appointment",
    date: "May 10, 2024",
    description:
      "Medical examination appointment scheduled and completed at an approved panel physician.",
  },
  {
    status: "completed",
    title: "File Drafted (SOP & Documents)",
    date: "May 20, 2024",
    description:
      "Statement of Purpose and all supporting documents prepared and finalized for visa submission.",
  },
  {
    status: "completed",
    title: "Application Submitted",
    date: "June 01, 2024",
    description:
      "Your application for the Canada Student Visa has been successfully submitted.",
  },
  {
    status: "completed",
    title: "Biometrics Appointment",
    date: "June 10, 2024",
    description: "Biometrics information was collected and submitted.",
  },
  {
    status: "completed",
    title: "Medical Examination",
    date: "June 15, 2024",
    description:
      "Medical exam results have been received and are satisfactory.",
  },
  {
    status: "in-progress",
    title: "Background Check",
    date: "Ongoing",
    description: "Your application is currently undergoing a background check.",
  },
  {
    status: "pending",
    title: "Passport Submission Request",
    date: "Pending",
    description: "Awaiting request for passport submission.",
  },
  {
    status: "pending",
    title: "Final Decision",
    date: "Pending",
    description: "Your application is awaiting a final decision.",
  },
];

const StatusIcon = ({ status }: { status: string }) => {
  if (status === "completed") {
    return <CheckCircle2 className="h-6 w-6 text-green-500" />;
  }
  if (status === "in-progress") {
    return <CircleDot className="h-6 w-6 text-blue-600 animate-pulse" />;
  }
  return <Circle className="h-6 w-6 text-gray-400" />;
};

export default function FileStatusPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Visa Application Status</h1>
        <p className="text-gray-500">
          Track your Canada Student Visa application (File: F123456789).
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="relative pl-8">
          {/* Vertical Line */}
          <div className="absolute left-11 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2"></div>

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div key={index} className="flex items-start gap-6">
                <div className="flex h-8 w-8 items-center justify-center rounded-full z-10 shrink-0 bg-white border-2 border-blue-600 mt-1">
                  <StatusIcon status={event.status} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-lg">{event.title}</p>
                  <p className="text-sm text-gray-500">{event.date}</p>
                  <p className="mt-2 text-gray-700">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
