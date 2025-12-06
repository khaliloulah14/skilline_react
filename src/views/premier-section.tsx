import TitleSection from "../components/title";
import type { CardProps, TitleSectionProps } from "../lib/types";
import Card from "../components/card";
import { FaFileInvoice } from "react-icons/fa";
import { BiCalendar } from "react-icons/bi";
import { MdGroups } from "react-icons/md";

const titre: TitleSectionProps = {
  titre: "All-In-One",
  sousTitre: "Cloud Software.",
  description:
    "Skilline is one powerful online software suite that combines all the tools needed to run a successful school or office.",
};

const Cards: CardProps[] = [
  {
    title: "Online Billing, Invoicing, & Contracts",
    content:
      "Simple and secure control of your organization’s financial and legal transactions. Send customized invoices and contracts",
    icon: <FaFileInvoice />,
  },
  {
    title: "Easy Scheduling & Attendance Tracking",
    content:
      "Schedule and reserve classrooms at one campus or multiple campuses. Keep detailed records of student attendance",
    icon: <BiCalendar />,
  },
  {
    title: "Customer Tracking",
    content:
      "Automate and track emails to individuals or groups. Skilline’s built-in system helps organize your organization",
    icon: <MdGroups />,
  },
];

export default function PremierSection() {
  return (
    <div className="my-24 text-center px-6 lg:px-20 space-y-12">

      <TitleSection
        titre={titre.titre}
        sousTitre={titre.sousTitre}
        description={titre.description}
      />

      {/* Grille responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {Cards.map((card, index) => (
          <Card
            key={index}
            title={card.title}
            content={card.content}
            icon={card.icon}
          />
        ))}
      </div>

    </div>
  );
}
