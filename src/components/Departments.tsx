import { siteConfig } from "@/config/site";

const Departments = ({ className = "" }: { className?: string }) => (
  <ul className={`border-t border-border ${className}`}>
    {siteConfig.clients.map((client) => (
      <li key={client.name} className="border-b border-border py-4 text-lg lg:text-xl font-medium tracking-[-0.01em]">
        {client.fullName ?? client.name}
      </li>
    ))}
  </ul>
);

export default Departments;
