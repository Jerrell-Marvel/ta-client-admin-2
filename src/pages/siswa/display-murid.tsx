import { Avatar, Button, Input, Pagination, Select, SelectItem, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from "@heroui/react";
import { SVGProps, useState } from "react";
import { Link as HeroUILink } from "@heroui/link";
import { Link } from "react-router-dom";
import { JSX } from "react/jsx-runtime";

const data = [
  { nama: "Ahmad Suryadi", kelas: "1A" },
  { nama: "Budi Santoso", kelas: "1A" },
  { nama: "Citra Purnama", kelas: "1A" },
  { nama: "Dewi Lestari", kelas: "1A" },
  { nama: "Eko Prasetyo", kelas: "1A" },
  { nama: "Fajar Hidayat", kelas: "1B" },
  { nama: "Gita Rahmawati", kelas: "1B" },
  { nama: "Hendra Saputra", kelas: "1B" },
  { nama: "Indah Permatasari", kelas: "1B" },
  { nama: "Joko Susanto", kelas: "1C" },
  { nama: "Kartika Dewi", kelas: "1C" },
  { nama: "Lina Marlina", kelas: "1C" },
  { nama: "Mulyadi Wijaya", kelas: "1C" },
  { nama: "Novianti Sari", kelas: "2A" },
  { nama: "Oka Setiawan", kelas: "2A" },
  { nama: "Putri Melati", kelas: "2A" },
  { nama: "Qory Ananda", kelas: "2A" },
  { nama: "Rizki Ramadhan", kelas: "2B" },
  { nama: "Sari Puspita", kelas: "2B" },
  { nama: "Teguh Wibowo", kelas: "2B" },
  { nama: "Umar Said", kelas: "2B" },
  { nama: "Vina Maharani", kelas: "2C" },
  { nama: "Wahyu Saputra", kelas: "2C" },
  { nama: "Xenia Putri", kelas: "2C" },
  { nama: "Yoga Pratama", kelas: "2C" },
  { nama: "Zahra Amalia", kelas: "3A" },
  { nama: "Ari Nugroho", kelas: "3A" },
  { nama: "Bayu Anggara", kelas: "3A" },
  { nama: "Cindy Oktaviani", kelas: "3A" },
  { nama: "Dedi Kurniawan", kelas: "3B" },
  { nama: "Elsa Fitriani", kelas: "3B" },
  { nama: "Faisal Hakim", kelas: "3B" },
  { nama: "Gilang Pradana", kelas: "3B" },
  { nama: "Hesti Nuraini", kelas: "3C" },
  { nama: "Irfan Maulana", kelas: "3C" },
  { nama: "Jihan Rizky", kelas: "3C" },
  { nama: "Kiki Anwar", kelas: "3C" },
  { nama: "Lukman Hakim", kelas: "4A" },
  { nama: "Maya Sari", kelas: "4A" },
  { nama: "Nanda Firdaus", kelas: "4A" },
  { nama: "Oni Prasetya", kelas: "4A" },
  { nama: "Prita Kurniasih", kelas: "4B" },
  { nama: "Qomarudin", kelas: "4B" },
  { nama: "Rina Oktavia", kelas: "4B" },
  { nama: "Sandy Gunawan", kelas: "4B" },
  { nama: "Tasya Wulandari", kelas: "4C" },
  { nama: "Uli Herawati", kelas: "4C" },
  { nama: "Vino Ardiansyah", kelas: "4C" },
  { nama: "Winda Agustina", kelas: "4C" },
  { nama: "Yusuf Fadli", kelas: "5A" },
  { nama: "Zaki Maulana", kelas: "5A" },
  { nama: "Anisa Nurhaliza", kelas: "5A" },
  { nama: "Bagas Perdana", kelas: "5A" },
  { nama: "Cika Maharani", kelas: "5B" },
  { nama: "Danu Rahmat", kelas: "5B" },
  { nama: "Eriska Fitri", kelas: "5B" },
  { nama: "Farhan Alwi", kelas: "5B" },
  { nama: "Gusti Ayu", kelas: "5C" },
  { nama: "Hana Mardiana", kelas: "5C" },
  { nama: "Ihsan Rifai", kelas: "5C" },
  { nama: "Jamilah Nur", kelas: "5C" },
  { nama: "Kevin Alvaro", kelas: "6A" },
  { nama: "Laila Hasanah", kelas: "6A" },
  { nama: "Mahesa Putra", kelas: "6A" },
  { nama: "Nadya Kurnia", kelas: "6A" },
  { nama: "Omar Zain", kelas: "6B" },
  { nama: "Puspa Anggraini", kelas: "6B" },
  { nama: "Qiana Alia", kelas: "6B" },
  { nama: "Rafi Darmawan", kelas: "6B" },
  { nama: "Salsa Camelia", kelas: "6C" },
  { nama: "Taufik Ramadhan", kelas: "6C" },
  { nama: "Usman Faiz", kelas: "6C" },
  { nama: "Vira Ayuningtyas", kelas: "6C" },
  { nama: "Wawan Hermawan", kelas: "1A" },
  { nama: "Yani Sari", kelas: "1B" },
  { nama: "Zulfan Aditya", kelas: "1C" },
  { nama: "Alya Fadila", kelas: "2A" },
  { nama: "Bintang Reza", kelas: "2B" },
  { nama: "Cahya Larasati", kelas: "2C" },
  { nama: "Dion Maulana", kelas: "3A" },
  { nama: "Eka Damayanti", kelas: "3B" },
  { nama: "Fikri Ramadhan", kelas: "3C" },
  { nama: "Galih Saputra", kelas: "4A" },
  { nama: "Hilmi Nurfadillah", kelas: "4B" },
  { nama: "Intan Aulia", kelas: "4C" },
  { nama: "Junaedi Akbar", kelas: "5A" },
  { nama: "Kirana Salsabila", kelas: "5B" },
  { nama: "Luthfi Hakim", kelas: "5C" },
  { nama: "Mega Larasati", kelas: "6A" },
  { nama: "Naufal Gibran", kelas: "6B" },
  { nama: "Ovi Setyaningrum", kelas: "6C" },
];

const columns = [
  {
    key: "nama",
    label: "NAMA",
  },
  {
    key: "kelas",
    label: "KELAS",
  },
];

const kelas = ["all", "1A", "1B", "1C", "2A", "2B", "2C", "3A", "3B", "3C", "4A", "4B", "4C", "5A", "5B", "5C", "6A", "6B", "6C"];

const dummyProfilePict = ["https://i.pravatar.cc/150?u=a042581f4e29026024d", "https://i.pravatar.cc/150?u=a042581f4e29026704d"];

const sortOptions = ["none", "ascending", "descending"];

import {} from "@heroui/react";
import Line from "@/components/Line";
import { SearchIcon } from "@/components/icons/SearchIcon";

const detailData = {
  kelas: "6a",
  namaLengkap: "Ahmad Suryadi",
  gender: "Laki-laki",
  alamat: "jalan pepaya No. 15",
};

export default function DisplayMuridPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSort, setSelectedSort] = useState("none");
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedKelas, setSelectedKelas] = useState("all");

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
                  <h3 className="text-xl font-semibold">{`${detailData.namaLengkap} (${detailData.kelas})`}</h3>
                </div>

                <Line className="my-2" />

                <div>
                  <p>Gender : {detailData.gender}</p>
                  <p>Alamat : {detailData.alamat}</p>
                </div>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>

      <div className="pb-12">
        <Link
          className="fixed bottom-4 right-4"
          to={"/murid/tambah"}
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
        <div className="flex w-full gap-4 mb-4">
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

          <Select
            className="max-w-xs"
            label="Kelas"
            selectedKeys={[selectedKelas]}
            variant="bordered"
            onChange={(e) => {
              setSelectedKelas(e.target.value);
            }}
          >
            {kelas.map((k) => (
              <SelectItem key={k}>{k}</SelectItem>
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
                  <HeroUILink href={`/murid/edit/${data[(currentPage - 1) * 10 + i].nama}}`}>Edit</HeroUILink>
                  <Button
                    color="primary"
                    size="sm"
                    onPress={onOpen}
                  >
                    Detail
                  </Button>

                  <button>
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
                  </button>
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
