import type { Selection } from "@heroui/react";

import React, { useEffect, useState } from "react";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, getKeyValue, Pagination } from "@heroui/react";

const rows = [
  {
    key: "1",
    name: "Tony Reichert",
    role: "CEO",
    status: "Active",
  },
  {
    key: "2",
    name: "Zoey Lang",
    role: "Technical Lead",
    status: "Paused",
  },
  {
    key: "3",
    name: "Jane Fisher",
    role: "Senior Developer",
    status: "Active",
  },
  {
    key: "4",
    name: "William Howard",
    role: "Community Manager",
    status: "Vacation",
  },
];

const columns = [
  {
    key: "name",
    label: "NAME",
  },
];

const murid = [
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

export default function Study() {
  const [data, setData] = useState(murid.slice(0, 10));
  const [selectedKeys, setSelectedKeys] = useState<Selection>(new Set([]));
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const start = (currentPage - 1) * 10;
    const end = start + 10;
    const newData = murid.slice(start, end);

    setData(newData);
  }, [currentPage, murid]);

  return (
    <>
      <Table
        aria-label="Controlled table example with dynamic content"
        selectedKeys={selectedKeys}
        selectionMode="multiple"
        onSelectionChange={setSelectedKeys}
        className="mb-4"
      >
        <TableHeader>
          {columns.map((col) => {
            return <TableColumn key={col.key}>{col.label}</TableColumn>;
          })}
        </TableHeader>

        <TableBody>
          {data.map((d) => {
            return (
              <TableRow key={d.nama}>
                <TableCell>{d.nama}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <div className="flex justify-center">
        <Pagination
          showControls
          page={currentPage}
          total={4}
          onChange={setCurrentPage}
        />
      </div>
    </>
  );
}
