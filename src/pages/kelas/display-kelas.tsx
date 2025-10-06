import { Avatar, Button, Input, Pagination, Select, SelectItem, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from "@heroui/react";
import { SVGProps, useState } from "react";
import { Link as HeroUILink } from "@heroui/link";
import { Link } from "react-router-dom";
import { JSX } from "react/jsx-runtime";

const data = [
  { nomor: 1, variant: "A" },
  { nomor: 1, variant: "B" },
  { nomor: 1, variant: "C" },
  { nomor: 2, variant: "A" },
  { nomor: 2, variant: "B" },
  { nomor: 2, variant: "C" },
  { nomor: 3, variant: "A" },
  { nomor: 3, variant: "B" },
  { nomor: 3, variant: "C" },
  { nomor: 4, variant: "A" },
  { nomor: 4, variant: "B" },
  { nomor: 4, variant: "C" },
  { nomor: 5, variant: "A" },
  { nomor: 5, variant: "B" },
  { nomor: 5, variant: "C" },
  { nomor: 6, variant: "A" },
  { nomor: 6, variant: "B" },
  { nomor: 6, variant: "C" },
];

const dummyProfilePict = ["https://i.pravatar.cc/150?u=a042581f4e29026024d", "https://i.pravatar.cc/150?u=a042581f4e29026704d"];

const sortOptions = ["all", "1", "2", "3", "4", "5", "6"];

import {} from "@heroui/react";
import Line from "@/components/Line";
import { p } from "framer-motion/client";

const detailData = {
  nomor: 6,
  variant: "C",
  murid: [
    "Alya Putri",
    "Bima Pratama",
    "Citra Ayu",
    "Dimas Saputra",
    "Eka Lestari",
    "Fajar Nugroho",
    "Gita Sari",
    "Hari Wijaya",
    "Indah Permata",
    "Joko Santoso",
    "Kirana Dewi",
    "Lutfi Hidayat",
    "Mega Anjani",
    "Naufal Rizky",
    "Oki Maulana",
    "Putri Amelia",
    "Qori Zahra",
    "Rafi Ramadhan",
    "Salsa Maharani",
    "Tegar Saputra",
  ],
};

const colors = ["#FF5733", "#33FF57", "#3357FF", "#F1C40F", "#9B59B6", "#1ABC9C"];

export default function DisplayKelasPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedKelas, setSelectedKelas] = useState("all");
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <>
      <Modal
        isDismissable={true}
        isKeyboardDismissDisabled={true}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalBody className="p-8">
                <div className="flex items-center gap-6">
                  <h3 className="text-xl font-semibold">{`Kelas ${detailData.nomor}${detailData.variant}`}</h3>
                </div>

                <Line className="my-2" />

                <div>
                  {detailData.murid.map((m) => {
                    return <p key={m}>{m}</p>;
                  })}
                </div>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>

      <Link
        className="fixed bottom-4 right-4"
        to={"/guru/tambah"}
      >
        <Button
          className="w-full"
          color="primary"
          size="md"
        >
          <svg
            fill="none"
            height="24"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line
              stroke="white"
              strokeLinecap="round"
              strokeWidth="2"
              x1="12"
              x2="12"
              y1="5"
              y2="19"
            />
            <line
              stroke="white"
              strokeLinecap="round"
              strokeWidth="2"
              x1="5"
              x2="19"
              y1="12"
              y2="12"
            />
          </svg>
          Tambah
        </Button>
      </Link>

      <div className="pb-12">
        <div className="flex justify-end w-full items-center mb-4">
          <Select
            className="max-w-xs"
            label="Filter Kelas"
            selectedKeys={[selectedKelas]}
            variant="bordered"
            onChange={(e) => {
              setSelectedKelas(e.target.value);
            }}
          >
            {sortOptions.map((option) => (
              <SelectItem key={option}>{option}</SelectItem>
            ))}
          </Select>
        </div>

        <div className="flex flex-col gap-4 mb-4">
          {Array.from({ length: 10 }).map((d, i) => {
            return (
              <div
                key={data[(currentPage - 1) * 10 + i].nomor + i}
                className="flex justify-between p-4 bg-slate-100 rounded-md"
              >
                <div className="flex items-center gap-4">
                  <p>{`${data[(currentPage - 1) * 10 + i].nomor}${data[(currentPage - 1) * 10 + i].variant}`}</p>
                </div>

                <div className="flex gap-4 items-center">
                  <HeroUILink href={`/guru/edit/${data[(currentPage - 1) * 10 + i].nomor}}`}>Edit</HeroUILink>

                  <Button
                    color="primary"
                    size="sm"
                    onPress={onOpen}
                  >
                    Detail
                  </Button>

                  <svg
                    className="fill-[#FA5252]"
                    height="24"
                    viewBox="0 0 24 24"
                    width="24"
                    x="0px"
                    xmlns="http://www.w3.org/2000/svg"
                    y="0px"
                  >
                    <path d="M 10 2 L 9 3 L 4 3 L 4 5 L 5 5 L 5 20 C 5 20.522222 5.1913289 21.05461 5.5683594 21.431641 C 5.9453899 21.808671 6.4777778 22 7 22 L 17 22 C 17.522222 22 18.05461 21.808671 18.431641 21.431641 C 18.808671 21.05461 19 20.522222 19 20 L 19 5 L 20 5 L 20 3 L 15 3 L 14 2 L 10 2 z M 7 5 L 17 5 L 17 20 L 7 20 L 7 5 z M 9 7 L 9 18 L 11 18 L 11 7 L 9 7 z M 13 7 L 13 18 L 15 18 L 15 7 L 13 7 z" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
