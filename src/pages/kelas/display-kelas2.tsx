import { Avatar, Button, Input, Pagination, Select, SelectItem, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure, Table, TableHeader, TableColumn, TableBody, TableCell, TableRow, getKeyValue } from "@heroui/react";
import { SVGProps, useCallback, useEffect, useState } from "react";
import { Link as HeroUILink } from "@heroui/link";
import { Link } from "react-router-dom";
import { JSX } from "react/jsx-runtime";

type Kelas = {
  nomor: number;
  variant: string;
};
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

const columns = [
  { key: "name", label: "NAME" },
  { key: "action", label: "ACTION" },
];

const dummyProfilePict = ["https://i.pravatar.cc/150?u=a042581f4e29026024d", "https://i.pravatar.cc/150?u=a042581f4e29026704d"];

const sortOptions = ["all", "1", "2", "3", "4", "5", "6"];

import { TrashcanIcon } from "@/components/icons/TrashcanIcon";
import UserProfile from "@/components/UserProfile";
import { PlusIcon } from "./study2";
import { toast } from "react-toastify";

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

export default function DisplayKelas2Page() {
  const [kelas, setKelas] = useState(data);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedKelas, setSelectedKelas] = useState("all");
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const [selectedKelasDelete, setSelectedKelasDelete] = useState<Kelas | null>(null);
  const { isOpen: isOpenDelete, onOpen: onOpenDelete, onOpenChange: onOpenChangeDelete } = useDisclosure();

  const renderCell = useCallback((kelas: Kelas, columnKey: React.Key) => {
    const cellValue = kelas[columnKey as keyof Kelas];

    switch (columnKey) {
      case "name":
        return `${kelas.nomor}${kelas.variant}`;
      case "action":
        return (
          <div className="flex gap-4 items-center">
            <HeroUILink href={`/kelas/edit/123`}>Edit</HeroUILink>

            <Button
              color="primary"
              size="sm"
              onPress={onOpen}
            >
              Detail
            </Button>

            <button
              onClick={() => {
                setSelectedKelasDelete(kelas);
                onOpenDelete();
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
        isOpen={isOpenDelete}
        onOpenChange={onOpenChangeDelete}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Apakah anda yakin ingin menghapus {`${selectedKelasDelete?.nomor}${selectedKelasDelete?.variant}`} ?</ModalHeader>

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
                    setSelectedKelasDelete(null);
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

      <Modal
        isDismissable={true}
        isKeyboardDismissDisabled={true}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <div className="flex items-center gap-6">
                  <h3 className="text-xl font-semibold">{`Kelas ${detailData.nomor}${detailData.variant}`}</h3>
                </div>
              </ModalHeader>
              <ModalBody>
                <div className="flex flex-col gap-4">
                  {detailData.murid.map((m, i) => {
                    return (
                      <UserProfile
                        key={m}
                        avatarUrl={dummyProfilePict[i % 2]}
                        name={m}
                      />
                    );
                  })}
                </div>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>

      <Button
        as={Link}
        className="fixed bottom-4 right-4 z-30"
        to="/kelas/tambah"
        color="primary"
        size="md"
        startContent={<PlusIcon />}
      >
        Tambah
      </Button>

      <div className="pb-12">
        <Select
          className="mb-4"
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

        <Table
          isCompact
          aria-label="Controlled table example with dynamic content"
          className="mb-4"
        >
          <TableHeader>
            {columns.map((col) => {
              return <TableColumn key={col.key}>{col.label}</TableColumn>;
            })}
          </TableHeader>

          <TableBody items={data}>
            {(item) => <TableRow key={item.nomor + item.variant}>{(columnKey) => <TableCell>{renderCell(item, columnKey)}</TableCell>}</TableRow>}

            {/* {kelas.map((k, i) => {
              return (
                <TableRow key={k.nomor + i}>
                  <TableCell>{`${k.nomor}${k.variant}`}</TableCell>
                  <TableCell>
                    <div className="flex gap-4 items-center">
                      <HeroUILink href={`/kelas/edit/123`}>Edit</HeroUILink>

                      <Button
                        color="primary"
                        size="sm"
                        onPress={onOpen}
                      >
                        Detail
                      </Button>

                      <TrashcanIcon />
                    </div>
                  </TableCell>
                </TableRow>
              );
            })} */}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
