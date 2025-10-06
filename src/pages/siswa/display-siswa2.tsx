import { Avatar, Button, Input, Pagination, Select, SelectItem, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/react";
import { SVGProps, useCallback, useEffect, useState } from "react";
import { Link as HeroUILink } from "@heroui/link";
import { Link } from "react-router-dom";
import { JSX } from "react/jsx-runtime";

const data = [
  {
    nama: "Ahmad Suryadi",
    kelas: "1A",
    gender: "Laki-laki",
    alamat: "Jl. Flamboyan No.6",
  },
  {
    nama: "Budi Santoso",
    kelas: "1A",
    gender: "Laki-laki",
    alamat: "Jl. Dahlia No.2",
  },
  {
    nama: "Citra Purnama",
    kelas: "1A",
    gender: "Perempuan",
    alamat: "Jl. Mawar No.7",
  },
  {
    nama: "Dewi Lestari",
    kelas: "1A",
    gender: "Perempuan",
    alamat: "Jl. Kenanga No.3",
  },
  {
    nama: "Eko Prasetyo",
    kelas: "1A",
    gender: "Laki-laki",
    alamat: "Jl. Anggrek No.5",
  },
  {
    nama: "Fajar Hidayat",
    kelas: "1B",
    gender: "Laki-laki",
    alamat: "Jl. Kamboja No.4",
  },
  {
    nama: "Gita Rahmawati",
    kelas: "1B",
    gender: "Perempuan",
    alamat: "Jl. Melati No.1",
  },
  {
    nama: "Hendra Saputra",
    kelas: "1B",
    gender: "Laki-laki",
    alamat: "Jl. Melati No.1",
  },
  {
    nama: "Indah Permatasari",
    kelas: "1B",
    gender: "Perempuan",
    alamat: "Jl. Dahlia No.2",
  },
  {
    nama: "Joko Susanto",
    kelas: "1C",
    gender: "Laki-laki",
    alamat: "Jl. Flamboyan No.6",
  },
  {
    nama: "Kartika Dewi",
    kelas: "1C",
    gender: "Perempuan",
    alamat: "Jl. Kenanga No.3",
  },
  {
    nama: "Lina Marlina",
    kelas: "1C",
    gender: "Perempuan",
    alamat: "Jl. Mawar No.7",
  },
  {
    nama: "Mulyadi Wijaya",
    kelas: "1C",
    gender: "Laki-laki",
    alamat: "Jl. Anggrek No.5",
  },
  {
    nama: "Novianti Sari",
    kelas: "2A",
    gender: "Perempuan",
    alamat: "Jl. Melati No.1",
  },
  {
    nama: "Oka Setiawan",
    kelas: "2A",
    gender: "Laki-laki",
    alamat: "Jl. Dahlia No.2",
  },
  {
    nama: "Putri Melati",
    kelas: "2A",
    gender: "Perempuan",
    alamat: "Jl. Kamboja No.4",
  },
  {
    nama: "Qory Ananda",
    kelas: "2A",
    gender: "Perempuan",
    alamat: "Jl. Flamboyan No.6",
  },
  {
    nama: "Rizki Ramadhan",
    kelas: "2B",
    gender: "Laki-laki",
    alamat: "Jl. Kenanga No.3",
  },
  {
    nama: "Sari Puspita",
    kelas: "2B",
    gender: "Perempuan",
    alamat: "Jl. Mawar No.7",
  },
  {
    nama: "Teguh Wibowo",
    kelas: "2B",
    gender: "Laki-laki",
    alamat: "Jl. Anggrek No.5",
  },
  {
    nama: "Umar Said",
    kelas: "2B",
    gender: "Laki-laki",
    alamat: "Jl. Melati No.1",
  },
  {
    nama: "Vina Maharani",
    kelas: "2C",
    gender: "Perempuan",
    alamat: "Jl. Kamboja No.4",
  },
  {
    nama: "Wahyu Saputra",
    kelas: "2C",
    gender: "Laki-laki",
    alamat: "Jl. Kenanga No.3",
  },
  {
    nama: "Xenia Putri",
    kelas: "2C",
    gender: "Perempuan",
    alamat: "Jl. Dahlia No.2",
  },
  {
    nama: "Yoga Pratama",
    kelas: "2C",
    gender: "Laki-laki",
    alamat: "Jl. Anggrek No.5",
  },
  {
    nama: "Zahra Amalia",
    kelas: "3A",
    gender: "Perempuan",
    alamat: "Jl. Flamboyan No.6",
  },
  {
    nama: "Ari Nugroho",
    kelas: "3A",
    gender: "Laki-laki",
    alamat: "Jl. Mawar No.7",
  },
  {
    nama: "Bayu Anggara",
    kelas: "3A",
    gender: "Laki-laki",
    alamat: "Jl. Melati No.1",
  },
  {
    nama: "Cindy Oktaviani",
    kelas: "3A",
    gender: "Perempuan",
    alamat: "Jl. Kamboja No.4",
  },
  {
    nama: "Dedi Kurniawan",
    kelas: "3B",
    gender: "Laki-laki",
    alamat: "Jl. Dahlia No.2",
  },
  {
    nama: "Elsa Fitriani",
    kelas: "3B",
    gender: "Perempuan",
    alamat: "Jl. Mawar No.7",
  },
  {
    nama: "Faisal Hakim",
    kelas: "3B",
    gender: "Laki-laki",
    alamat: "Jl. Anggrek No.5",
  },
  {
    nama: "Gilang Pradana",
    kelas: "3B",
    gender: "Laki-laki",
    alamat: "Jl. Melati No.1",
  },
  {
    nama: "Hesti Nuraini",
    kelas: "3C",
    gender: "Perempuan",
    alamat: "Jl. Kenanga No.3",
  },
  {
    nama: "Irfan Maulana",
    kelas: "3C",
    gender: "Laki-laki",
    alamat: "Jl. Dahlia No.2",
  },
  {
    nama: "Jihan Rizky",
    kelas: "3C",
    gender: "Perempuan",
    alamat: "Jl. Kamboja No.4",
  },
  {
    nama: "Kiki Anwar",
    kelas: "3C",
    gender: "Laki-laki",
    alamat: "Jl. Flamboyan No.6",
  },
  {
    nama: "Lukman Hakim",
    kelas: "4A",
    gender: "Laki-laki",
    alamat: "Jl. Mawar No.7",
  },
  {
    nama: "Maya Sari",
    kelas: "4A",
    gender: "Perempuan",
    alamat: "Jl. Kenanga No.3",
  },
  {
    nama: "Nanda Firdaus",
    kelas: "4A",
    gender: "Laki-laki",
    alamat: "Jl. Dahlia No.2",
  },
];

type Murid = {
  nama: string;
  kelas: string;
  gender: string;
  alamat: string;
};

const columns = [
  {
    key: "nama",
    label: "NAMA",
  },
  {
    key: "gender",
    label: "GENDER",
  },
  {
    key: "alamat",
    label: "ALAMAT",
  },
  {
    key: "kelas",
    label: "KELAS",
  },
  {
    key: "action",
    label: "ACTION",
  },
];

const kelas = ["all", "1A", "1B", "1C", "2A", "2B", "2C", "3A", "3B", "3C", "4A", "4B", "4C", "5A", "5B", "5C", "6A", "6B", "6C"];

const dummyProfilePict = ["https://i.pravatar.cc/150?u=a042581f4e29026024d", "https://i.pravatar.cc/150?u=a042581f4e29026704d"];

const sortOptions = ["none", "ascending", "descending"];

import {} from "@heroui/react";
import Line from "@/components/Line";
import { SearchIcon } from "@/components/icons/SearchIcon";
import { TrashcanIcon } from "@/components/icons/TrashcanIcon";
import { PlusIcon } from "../kelas/study2";
import { toast } from "react-toastify";

const detailData = {
  kelas: "6a",
  namaLengkap: "Ahmad Suryadi",
  gender: "Laki-laki",
  alamat: "jalan pepaya No. 15",
};

export default function DisplayMurid2Page() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSort, setSelectedSort] = useState("none");
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedKelas, setSelectedKelas] = useState("all");
  const [murid, setMurid] = useState<Murid[]>([]);

  const [selectedMurid, setSelectedMurid] = useState<Murid | null>(null);

  useEffect(() => {
    const start = (currentPage - 1) * 10;
    const end = start + 10;
    const newMurid = data.slice(start, end);

    setMurid(newMurid);
  }, [currentPage]);

  const renderCell = useCallback((murid: Murid, columnKey: React.Key) => {
    const cellValue = murid[columnKey as keyof Murid];

    switch (columnKey) {
      case "nama":
        return (
          <div className="flex gap-2 items-center">
            <Avatar src={dummyProfilePict[Math.floor(Math.random() * 2)]} />
            <p>{murid.nama}</p>
          </div>
        );
      case "action":
        return (
          <div className="flex gap-4 items-center">
            <HeroUILink href={`/murid/edit/123`}>Edit</HeroUILink>

            <button
              onClick={() => {
                setSelectedMurid(murid);
                onOpen();
              }}
            >
              <TrashcanIcon />
            </button>
          </div>
        );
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
              <ModalHeader className="flex flex-col gap-1">Apakah anda yakin ingin menghapus {selectedMurid?.nama} ?</ModalHeader>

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
                    setSelectedMurid(null);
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
          to="/murid/tambah"
          color="primary"
          size="md"
          startContent={<PlusIcon />}
        >
          Tambah
        </Button>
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

        <Table
          aria-label="Controlled table example with dynamic content"
          className="mb-4"
        >
          <TableHeader>
            {columns.map((col) => {
              return <TableColumn key={col.key}>{col.label}</TableColumn>;
            })}
          </TableHeader>

          <TableBody items={murid}>{(item) => <TableRow key={item.nama}>{(columnKey) => <TableCell>{renderCell(item, columnKey)}</TableCell>}</TableRow>}</TableBody>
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
