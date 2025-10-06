import { Avatar, Button, Input, Pagination, Select, SelectItem, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure, Table, TableBody, TableHeader, TableColumn, TableRow, TableCell } from "@heroui/react";
import { SVGProps, useCallback, useEffect, useState } from "react";
import { Link as HeroUILink } from "@heroui/link";
import { Link } from "react-router-dom";
import { JSX } from "react/jsx-runtime";

type Guru = {
  kelas: string[];
  nama: string;
  NIK: string;
  gender: string;
  email: string;
  alamat: string;
  nomorTelepon: string;
};

const data = [
  {
    kelas: ["5b"],
    nama: "Ahmad Suryadi",
    NIK: "3201234567890001",
    gender: "Laki-laki",
    email: "ahmad1@gmail.com",
    alamat: "Jl. Contoh No. 95",
    nomorTelepon: "083648952857",
  },
  {
    kelas: ["2c", "4c", "6b"],
    nama: "Budi Santoso",
    NIK: "3201234567890002",
    gender: "Laki-laki",
    email: "budi2@gmail.com",
    alamat: "Jl. Contoh No. 98",
    nomorTelepon: "089638164303",
  },
  {
    kelas: ["1b", "6b", "1a"],
    nama: "Citra Purnama",
    NIK: "3201234567890003",
    gender: "Laki-laki",
    email: "citra3@gmail.com",
    alamat: "Jl. Contoh No. 30",
    nomorTelepon: "089411382318",
  },
  {
    kelas: ["1a", "5a", "6a"],
    nama: "Dewi Lestari",
    NIK: "3201234567890004",
    gender: "Laki-laki",
    email: "dewi4@gmail.com",
    alamat: "Jl. Contoh No. 84",
    nomorTelepon: "087260268896",
  },
  {
    kelas: ["5c", "3a", "5b"],
    nama: "Eko Prasetyo",
    NIK: "3201234567890005",
    gender: "Laki-laki",
    email: "eko5@gmail.com",
    alamat: "Jl. Contoh No. 51",
    nomorTelepon: "082732279468",
  },
  {
    kelas: ["3b", "6b"],
    nama: "Fajar Hidayat",
    NIK: "3201234567890006",
    gender: "Laki-laki",
    email: "fajar6@gmail.com",
    alamat: "Jl. Contoh No. 17",
    nomorTelepon: "081065468737",
  },
  {
    kelas: ["2a"],
    nama: "Gita Rahmawati",
    NIK: "3201234567890007",
    gender: "Laki-laki",
    email: "gita7@gmail.com",
    alamat: "Jl. Contoh No. 56",
    nomorTelepon: "086147786296",
  },
  {
    kelas: ["3b"],
    nama: "Hendra Saputra",
    NIK: "3201234567890008",
    gender: "Laki-laki",
    email: "hendra8@gmail.com",
    alamat: "Jl. Contoh No. 35",
    nomorTelepon: "084286991560",
  },
  {
    kelas: ["1c", "6a", "6b"],
    nama: "Indah Permatasari",
    NIK: "3201234567890009",
    gender: "Laki-laki",
    email: "indah9@gmail.com",
    alamat: "Jl. Contoh No. 42",
    nomorTelepon: "081321700626",
  },
  {
    kelas: ["6b", "4c"],
    nama: "Joko Susanto",
    NIK: "3201234567890010",
    gender: "Laki-laki",
    email: "joko10@gmail.com",
    alamat: "Jl. Contoh No. 77",
    nomorTelepon: "088274600285",
  },
  {
    kelas: ["3c", "1a", "6a"],
    nama: "Kartika Dewi",
    NIK: "3201234567890011",
    gender: "Laki-laki",
    email: "kartika11@gmail.com",
    alamat: "Jl. Contoh No. 28",
    nomorTelepon: "083159723656",
  },
  {
    kelas: ["1a", "4a"],
    nama: "Lina Marlina",
    NIK: "3201234567890012",
    gender: "Laki-laki",
    email: "lina12@gmail.com",
    alamat: "Jl. Contoh No. 77",
    nomorTelepon: "082368051994",
  },
  {
    kelas: ["5c"],
    nama: "Mulyadi Wijaya",
    NIK: "3201234567890013",
    gender: "Laki-laki",
    email: "mulyadi13@gmail.com",
    alamat: "Jl. Contoh No. 12",
    nomorTelepon: "084259640131",
  },
  {
    kelas: ["4a"],
    nama: "Novianti Sari",
    NIK: "3201234567890014",
    gender: "Perempuan",
    email: "novianti14@gmail.com",
    alamat: "Jl. Contoh No. 59",
    nomorTelepon: "089753990785",
  },
  {
    kelas: ["6b"],
    nama: "Oka Setiawan",
    NIK: "3201234567890015",
    gender: "Perempuan",
    email: "oka15@gmail.com",
    alamat: "Jl. Contoh No. 76",
    nomorTelepon: "083916375751",
  },
  {
    kelas: ["3a"],
    nama: "Putri Melati",
    NIK: "3201234567890016",
    gender: "Perempuan",
    email: "putri16@gmail.com",
    alamat: "Jl. Contoh No. 1",
    nomorTelepon: "081326321859",
  },
  {
    kelas: ["4a", "3c"],
    nama: "Qory Ananda",
    NIK: "3201234567890017",
    gender: "Perempuan",
    email: "qory17@gmail.com",
    alamat: "Jl. Contoh No. 43",
    nomorTelepon: "087133447084",
  },
  {
    kelas: ["3a", "5a", "4c"],
    nama: "Rizki Ramadhan",
    NIK: "3201234567890018",
    gender: "Perempuan",
    email: "rizki18@gmail.com",
    alamat: "Jl. Contoh No. 30",
    nomorTelepon: "083632643776",
  },
  {
    kelas: ["3a", "4c", "2c"],
    nama: "Sari Puspita",
    NIK: "3201234567890019",
    gender: "Perempuan",
    email: "sari19@gmail.com",
    alamat: "Jl. Contoh No. 49",
    nomorTelepon: "084795738686",
  },
  {
    kelas: ["4c", "1b", "4b"],
    nama: "Teguh Wibowo",
    NIK: "3201234567890020",
    gender: "Perempuan",
    email: "teguh20@gmail.com",
    alamat: "Jl. Contoh No. 9",
    nomorTelepon: "087033386895",
  },
  {
    kelas: ["3c", "1a"],
    nama: "Umar Said",
    NIK: "3201234567890021",
    gender: "Perempuan",
    email: "umar21@gmail.com",
    alamat: "Jl. Contoh No. 60",
    nomorTelepon: "087884155847",
  },
  {
    kelas: ["1c"],
    nama: "Vina Maharani",
    NIK: "3201234567890022",
    gender: "Perempuan",
    email: "vina22@gmail.com",
    alamat: "Jl. Contoh No. 47",
    nomorTelepon: "085307372333",
  },
  {
    kelas: ["5b", "3a", "6a"],
    nama: "Wahyu Saputra",
    NIK: "3201234567890023",
    gender: "Perempuan",
    email: "wahyu23@gmail.com",
    alamat: "Jl. Contoh No. 3",
    nomorTelepon: "087571167179",
  },
  {
    kelas: ["5b", "2b"],
    nama: "Xenia Putri",
    NIK: "3201234567890024",
    gender: "Perempuan",
    email: "xenia24@gmail.com",
    alamat: "Jl. Contoh No. 93",
    nomorTelepon: "086361962196",
  },
  {
    kelas: ["3c", "5b"],
    nama: "Yoga Pratama",
    NIK: "3201234567890025",
    gender: "Perempuan",
    email: "yoga25@gmail.com",
    alamat: "Jl. Contoh No. 66",
    nomorTelepon: "082256835671",
  },
  {
    kelas: ["3b", "1a", "2a"],
    nama: "Zahra Amalia",
    NIK: "3201234567890026",
    gender: "Perempuan",
    email: "zahra26@gmail.com",
    alamat: "Jl. Contoh No. 27",
    nomorTelepon: "086840389047",
  },
  {
    kelas: ["2c", "5b", "4a"],
    nama: "Ari Nugroho",
    NIK: "3201234567890027",
    gender: "Laki-laki",
    email: "ari27@gmail.com",
    alamat: "Jl. Contoh No. 49",
    nomorTelepon: "085000446807",
  },
  {
    kelas: ["3a", "4b"],
    nama: "Bayu Anggara",
    NIK: "3201234567890028",
    gender: "Laki-laki",
    email: "bayu28@gmail.com",
    alamat: "Jl. Contoh No. 50",
    nomorTelepon: "081295933057",
  },
  {
    kelas: ["1c"],
    nama: "Cindy Oktaviani",
    NIK: "3201234567890029",
    gender: "Laki-laki",
    email: "cindy29@gmail.com",
    alamat: "Jl. Contoh No. 12",
    nomorTelepon: "086319321528",
  },
  {
    kelas: ["5c", "4a"],
    nama: "Dedi Kurniawan",
    NIK: "3201234567890030",
    gender: "Laki-laki",
    email: "dedi30@gmail.com",
    alamat: "Jl. Contoh No. 78",
    nomorTelepon: "085409256908",
  },
  {
    kelas: ["1b"],
    nama: "Elsa Fitriani",
    NIK: "3201234567890031",
    gender: "Laki-laki",
    email: "elsa31@gmail.com",
    alamat: "Jl. Contoh No. 52",
    nomorTelepon: "083995478237",
  },
  {
    kelas: ["3c"],
    nama: "Faisal Hakim",
    NIK: "3201234567890032",
    gender: "Laki-laki",
    email: "faisal32@gmail.com",
    alamat: "Jl. Contoh No. 67",
    nomorTelepon: "089137836332",
  },
  {
    kelas: ["5c", "6c"],
    nama: "Gilang Pradana",
    NIK: "3201234567890033",
    gender: "Laki-laki",
    email: "gilang33@gmail.com",
    alamat: "Jl. Contoh No. 32",
    nomorTelepon: "088260281256",
  },
  {
    kelas: ["3a", "1a"],
    nama: "Hesti Nuraini",
    NIK: "3201234567890034",
    gender: "Laki-laki",
    email: "hesti34@gmail.com",
    alamat: "Jl. Contoh No. 38",
    nomorTelepon: "087030188934",
  },
  {
    kelas: ["6a", "3b"],
    nama: "Irfan Maulana",
    NIK: "3201234567890035",
    gender: "Laki-laki",
    email: "irfan35@gmail.com",
    alamat: "Jl. Contoh No. 39",
    nomorTelepon: "089010794832",
  },
  {
    kelas: ["1c", "2b", "6a"],
    nama: "Jihan Rizky",
    NIK: "3201234567890036",
    gender: "Laki-laki",
    email: "jihan36@gmail.com",
    alamat: "Jl. Contoh No. 28",
    nomorTelepon: "082509522534",
  },
  {
    kelas: ["2c"],
    nama: "Kiki Anwar",
    NIK: "3201234567890037",
    gender: "Laki-laki",
    email: "kiki37@gmail.com",
    alamat: "Jl. Contoh No. 22",
    nomorTelepon: "082200305289",
  },
  {
    kelas: ["3c"],
    nama: "Lukman Hakim",
    NIK: "3201234567890038",
    gender: "Laki-laki",
    email: "lukman38@gmail.com",
    alamat: "Jl. Contoh No. 51",
    nomorTelepon: "086727835275",
  },
  {
    kelas: ["2a"],
    nama: "Maya Sari",
    NIK: "3201234567890039",
    gender: "Laki-laki",
    email: "maya39@gmail.com",
    alamat: "Jl. Contoh No. 85",
    nomorTelepon: "087213107848",
  },
  {
    kelas: ["2c", "4a"],
    nama: "Nanda Firdaus",
    NIK: "3201234567890040",
    gender: "Perempuan",
    email: "nanda40@gmail.com",
    alamat: "Jl. Contoh No. 7",
    nomorTelepon: "086071175890",
  },
];
const columns = [
  { key: "nama", label: "NAMA" },
  { key: "NIK", label: "NIK" },
  { key: "gender", label: "GENDER" },
  { key: "email", label: "EMAIL" },
  { key: "alamat", label: "ALAMAT" },
  { key: "nomorTelepon", label: "NOMOR TELEPON" },
  { key: "kelas", label: "WALI KELAS" },
  { key: "action", label: "ACTION" },
];

const dummyProfilePict = ["https://i.pravatar.cc/150?u=a042581f4e29026024d", "https://i.pravatar.cc/150?u=a042581f4e29026704d"];

const sortOptions = ["none", "ascending", "descending"];

import {} from "@heroui/react";
import Line from "@/components/Line";
import { SearchIcon } from "@/components/icons/SearchIcon";
import { Key } from "@react-types/shared";
import { TrashcanIcon } from "@/components/icons/TrashcanIcon";
import { PlusIcon } from "../kelas/study2";
import { toast } from "react-toastify";

const detailData = {
  kelas: ["5b, 6a"],
  nama: "Ahmad Suryadi",
  NIK: "1234567891234567",
  gender: "Laki-laki",
  email: "ahmad123@gmail.com",
  alamat: "jalan pepaya No. 15",
  nomorTelepon: "082129897398",
};

export default function DisplayGuru2Page() {
  const [guru, setGuru] = useState<Guru[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSort, setSelectedSort] = useState("none");

  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const [selectedGuru, setSelectedGuru] = useState<Guru | null>(null);

  useEffect(() => {
    const start = (currentPage - 1) * 10;
    const end = start + 10;
    const newGuru = data.slice(start, end);

    setGuru(newGuru);
  }, [currentPage]);

  const renderCell = useCallback((guru: Guru, columnKey: React.Key) => {
    const cellValue = guru[columnKey as keyof Guru];

    switch (columnKey) {
      case "nama":
        return (
          <div className="flex gap-2 items-center">
            <Avatar src={dummyProfilePict[Math.floor(Math.random() * 2)]} />
            <p>{guru.nama}</p>
          </div>
        );
      case "action":
        return (
          <div className="flex gap-4 items-center">
            <HeroUILink href={`/guru/edit/123`}>Edit</HeroUILink>

            {/* <Button
              color="primary"
              size="sm"
              onPress={onOpen}
            >
              Detail
            </Button> */}
            <button
              onClick={() => {
                onOpen();
                setSelectedGuru(guru);
              }}
            >
              <TrashcanIcon />
            </button>
          </div>
        );
      case "kelas":
        return guru.kelas.join(", ");

      default:
        return cellValue;
    }
  }, []);

  return (
    <>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Apakah anda yakin ingin menghapus {selectedGuru?.nama} ?</ModalHeader>

              <ModalFooter>
                <Button
                  color="primary"
                  variant="bordered"
                  onPress={onClose}
                >
                  Tidak
                </Button>
                <Button
                  color="primary"
                  onPress={() => {
                    onClose();
                    setSelectedGuru(null);
                    toast.success("Berhasil Dihapus");
                  }}
                >
                  Ya
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
      <div className="pb-12">
        <Button
          as={Link}
          className="fixed bottom-4 right-4 z-50"
          to="/guru/tambah"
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

        <Table
          aria-label="Controlled table example with dynamic content"
          className="mb-4"
        >
          <TableHeader>
            {columns.map((col) => {
              return <TableColumn key={col.key}>{col.label}</TableColumn>;
            })}
          </TableHeader>

          <TableBody items={guru}>{(item) => <TableRow key={item.NIK}>{(columnKey) => <TableCell>{renderCell(item, columnKey)}</TableCell>}</TableRow>}</TableBody>
        </Table>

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
