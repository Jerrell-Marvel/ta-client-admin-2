import { Avatar, Button, Input, Pagination, Select, SelectItem, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from "@heroui/react";
import { SVGProps, useState } from "react";
import { Link as HeroUILink } from "@heroui/link";
import { Link } from "react-router-dom";
import { JSX } from "react/jsx-runtime";

const data = [
  { nama: "Ahmad Suryadi" },
  { nama: "Budi Santoso" },
  { nama: "Citra Purnama" },
  { nama: "Dewi Lestari" },
  { nama: "Eko Prasetyo" },
  { nama: "Fajar Hidayat" },
  { nama: "Gita Rahmawati" },
  { nama: "Hendra Saputra" },
  { nama: "Indah Permatasari" },
  { nama: "Joko Susanto" },
  { nama: "Kartika Dewi" },
  { nama: "Lina Marlina" },
  { nama: "Mulyadi Wijaya" },
  { nama: "Novianti Sari" },
  { nama: "Oka Setiawan" },
  { nama: "Putri Melati" },
  { nama: "Qory Ananda" },
  { nama: "Rizki Ramadhan" },
  { nama: "Sari Puspita" },
  { nama: "Teguh Wibowo" },
  { nama: "Umar Said" },
  { nama: "Vina Maharani" },
  { nama: "Wahyu Saputra" },
  { nama: "Xenia Putri" },
  { nama: "Yoga Pratama" },
  { nama: "Zahra Amalia" },
  { nama: "Ari Nugroho" },
  { nama: "Bayu Anggara" },
  { nama: "Cindy Oktaviani" },
  { nama: "Dedi Kurniawan" },
  { nama: "Elsa Fitriani" },
  { nama: "Faisal Hakim" },
  { nama: "Gilang Pradana" },
  { nama: "Hesti Nuraini" },
  { nama: "Irfan Maulana" },
  { nama: "Jihan Rizky" },
  { nama: "Kiki Anwar" },
  { nama: "Lukman Hakim" },
  { nama: "Maya Sari" },
  { nama: "Nanda Firdaus" },
];

const dummyProfilePict = ["https://i.pravatar.cc/150?u=a042581f4e29026024d", "https://i.pravatar.cc/150?u=a042581f4e29026704d"];

const sortOptions = ["none", "ascending", "descending"];

export const animals = [
  { key: "cat", label: "Cat" },
  { key: "dog", label: "Dog" },
  { key: "elephant", label: "Elephant" },
  { key: "lion", label: "Lion" },
  { key: "tiger", label: "Tiger" },
  { key: "giraffe", label: "Giraffe" },
  { key: "dolphin", label: "Dolphin" },
  { key: "penguin", label: "Penguin" },
  { key: "zebra", label: "Zebra" },
  { key: "shark", label: "Shark" },
  { key: "whale", label: "Whale" },
  { key: "otter", label: "Otter" },
  { key: "crocodile", label: "Crocodile" },
];

import {} from "@heroui/react";
import Line from "@/components/Line";
import { SearchIcon } from "@/components/icons/SearchIcon";
import { PlusIcon } from "../kelas/study2";

const detailData = {
  kelas: ["5b, 6a"],
  namaLengkap: "Ahmad Suryadi",
  NIK: "1234567891234567",
  gender: "Laki-laki",
  email: "ahmad123@gmail.com",
  alamat: "jalan pepaya No. 15",
  nomorTelepon: "082129897398",
};

export default function DisplayGuru() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSort, setSelectedSort] = useState("none");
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
                  <Avatar
                    size="lg"
                    src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
                  />
                  <h3 className="text-xl font-semibold">{`${detailData.namaLengkap} (${detailData.kelas.join(", ")})`}</h3>
                </div>

                <Line className="my-2" />

                <div>
                  <p>Email : {detailData.email}</p>
                  <p>Nomor Telepon : {detailData.email}</p>
                  <p>NIK : {detailData.NIK}</p>
                  <p>Gender : {detailData.gender}</p>
                  <p>Alamat : {detailData.alamat}</p>
                  <p>Nomor Telepon : {detailData.nomorTelepon}</p>
                </div>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>

      <div className="pb-12">
        <Button
          as={Link}
          className="fixed bottom-4 right-4"
          href="/guru/tambah"
          color="primary"
          size="md"
          startContent={<PlusIcon />}
        >
          Tambah
        </Button>

        <div className="grid grid-cols-[5fr,1fr] w-full gap-4 items-center mb-4">
          <Input
            isClearable
            label="Search"
            placeholder="Type to search..."
            radius="lg"
            startContent={<SearchIcon className="text-black/50 mb-0.5 text-slate-400 pointer-events-none flex-shrink-0" />}
            variant="bordered"
          />

          <Select
            className="max-w-xs"
            label="Sorting"
            selectedKeys={[selectedSort]}
            variant="bordered"
            onChange={(e) => {
              setSelectedSort(e.target.value);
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
                key={data[(currentPage - 1) * 10 + i].nama}
                className="flex justify-between p-4 bg-slate-100 rounded-md"
              >
                <div className="flex items-center gap-4">
                  <Avatar src={dummyProfilePict[i % 2]} />
                  <p>{data[(currentPage - 1) * 10 + i].nama}</p>
                </div>

                <div className="flex gap-4 items-center">
                  <HeroUILink href={`/guru/edit/${data[(currentPage - 1) * 10 + i].nama}}`}>Edit</HeroUILink>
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

        <div className="flex justify-center mb-4">
          <Pagination
            showControls
            page={currentPage}
            total={4}
            onChange={setCurrentPage}
          />
        </div>
      </div>
    </>
  );
}
