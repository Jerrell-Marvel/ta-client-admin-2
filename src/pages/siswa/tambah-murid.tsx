import { Button, Form, Input, Radio, RadioGroup } from "@heroui/react";
import { FormEvent, useState } from "react";

import { isValidNIK, isValidPhoneNumber } from "@/utils/validator";
import Line from "@/components/Line";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

type SubmitError = { name?: string };

export default function TambahMuridPage() {
  const [namaLengkap, setNameLengkap] = useState("");
  const [gender, setGender] = useState("Laki-laki");
  const [alamat, setAlamat] = useState("");
  const [submitErrors, setSubmitErrors] = useState<SubmitError>({});
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("Berhasil ditambahkan");
    navigate("/murid");

    console.log({ namaLengkap, gender, alamat });
  };

  return (
    <main>
      <h1 className="font-semibold text-3xl py-4">Tambah Murid</h1>
      <Line className="mb-4" />
      <Form
        className=""
        validationErrors={submitErrors}
        onSubmit={handleSubmit}
      >
        <Input
          isRequired
          errorMessage={({ validationDetails }) => {
            if (validationDetails.valueMissing) {
              return "Nama lengkap harus diisi";
            }

            return submitErrors.name;
          }}
          label="Nama lengkap"
          labelPlacement="outside"
          placeholder="Masukkan nama lengkap"
          value={namaLengkap}
          onValueChange={setNameLengkap}
        />

        <RadioGroup
          isRequired
          label="Jenis kelamin"
          orientation="horizontal"
          value={gender}
          onValueChange={setGender}
        >
          <Radio value="Laki-laki">Laki-laki</Radio>
          <Radio value="Perempuan">Perempuan</Radio>
        </RadioGroup>

        <Input
          isRequired
          errorMessage={({ validationDetails }) => {
            if (validationDetails.valueMissing) {
              return "Alamat harus diisi";
            }
          }}
          label="Alamat"
          labelPlacement="outside"
          placeholder="Masukkan Alamat"
          value={alamat}
          onValueChange={setAlamat}
        />

        <Input
          label="Foto profil"
          isRequired
          labelPlacement="outside"
          type="file"
          errorMessage={({ validationDetails }) => {
            if (validationDetails.valueMissing) {
              return "Foto profil harus diisi";
            }
          }}
          accept="image/png, image/jpg, image/jpeg"
        />

        <Button
          className="w-full mt-2"
          type="submit"
          color="primary"
        >
          Tambah
        </Button>
      </Form>
    </main>
  );
}
