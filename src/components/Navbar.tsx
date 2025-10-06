import { useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Link, Button } from "@heroui/react";
import { useState } from "react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const currentPath = location.pathname.split("/")[1];

  const navItems = [
    { label: "Guru", path: "guru" },
    { label: "Murid", path: "murid" },
    { label: "Kelas", path: "kelas" },
  ];

  return (
    <Navbar
      isBordered
      className="mb-4"
      isBlurred={false}
      onMenuOpenChange={setIsMenuOpen}
    >
      <NavbarContent>
        <NavbarBrand>
          <p className="font-bold text-inherit">JemputKu</p>
        </NavbarBrand>
      </NavbarContent>

      {navItems.map((item) => (
        <NavbarItem
          key={item.path}
          isActive={currentPath === item.path}
        >
          <Link
            href={`/${item.path}`}
            className="text-black"
          >
            {item.label}
          </Link>
        </NavbarItem>
      ))}

      <Button color="primary">Logout</Button>
    </Navbar>
  );
}
