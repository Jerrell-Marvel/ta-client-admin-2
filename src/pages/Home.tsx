import Line from "@/components/Line";
import { Link } from "react-router-dom";

const links = [
  { path: "/guru", label: "Guru" },
  { path: "/murid", label: "Murid" },
  { path: "/kelas", label: "Kelas" },
];

export default function HomePage() {
  return (
    <>
      {/* <h2 className="text-center text-4xl semibold mb-6">Kelola</h2>
      <Line /> */}
      <div className="flex justify-center w-full flex-wrap gap-8">
        {links.map((link) => {
          return (
            <Link
              key={link.label}
              className="p-20 border-[1px] border-primary rounded-lg hover:bg-primary hover:text-white"
              to={link.path}
            >
              <p className="text-xl">{link.label}</p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
