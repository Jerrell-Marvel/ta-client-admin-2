import Line from "@/components/Line";
import { isNumeric, isValidNIK, isValidPhoneNumber } from "@/utils/validator";
import { Avatar, Button, Form, Input, Radio, RadioGroup } from "@heroui/react";
import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

type SubmitError = { name?: string };

export default function EditGuruPage() {
  const [namaLengkap, setNameLengkap] = useState("Ahmad Suryadi");
  const [NIK, setNIK] = useState("1234567891234567");
  const [alamat, setAlamat] = useState("jalan pepaya No. 15");
  const [email, setEmail] = useState("ahmad123@gmail.com");
  const [nomorTelepon, setNomorTelepon] = useState("082129897398");
  const [submitErrors, setSubmitErrors] = useState<SubmitError>({});

  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("Berhasil diubah");
    navigate("/guru");

    console.log({ namaLengkap, NIK, alamat, nomorTelepon });
  };

  return (
    <main>
      <h1 className="font-semibold text-3xl py-4">Edit Guru</h1>
      <Line className="mb-4" />
      <Form
        className=""
        onSubmit={handleSubmit}
        validationErrors={submitErrors}
      >
        <Input
          label="Nama lengkap"
          placeholder="Masukkan nama lengkap"
          value={namaLengkap}
          onValueChange={setNameLengkap}
          isRequired
          labelPlacement="outside"
          errorMessage={({ validationDetails }) => {
            if (validationDetails.valueMissing) {
              return "Nama lengkap harus diisi";
            }

            return submitErrors.name;
          }}
        />

        <Input
          isRequired
          errorMessage={({ validationDetails }) => {
            if (validationDetails.valueMissing) {
              return "Email harus diisi";
            }
            if (validationDetails.typeMismatch) {
              return "Email tidak valid";
            }
          }}
          label="Email"
          labelPlacement="outside"
          name="email"
          placeholder="Enter your email"
          type="email"
          value={email}
          onValueChange={setEmail}
        />

        <Input
          label="NIK"
          placeholder="Masukkan NIK"
          value={NIK}
          onValueChange={setNIK}
          isRequired
          labelPlacement="outside"
          errorMessage={({ validationDetails, validationErrors }) => {
            if (validationDetails.valueMissing) {
              return "NIK harus diisi";
            }

            if (validationDetails.customError) {
              return validationErrors[0];
            }
          }}
          validate={(value) => {
            if (value && !isValidNIK(value)) {
              return "NIK tidak valid. Pastikan terdiri dari 16 digit angka";
            }
          }}
        />

        <Input
          label="Alamat"
          placeholder="Masukkan Alamat"
          value={alamat}
          onValueChange={setAlamat}
          isRequired
          labelPlacement="outside"
          errorMessage={({ validationDetails }) => {
            if (validationDetails.valueMissing) {
              return "Alamat harus diisi";
            }
          }}
        />

        <Input
          label="Nomor telepon"
          placeholder="Masukkan nomor telepon"
          value={nomorTelepon}
          onValueChange={setNomorTelepon}
          isRequired
          labelPlacement="outside"
          errorMessage={({ validationDetails, validationErrors }) => {
            if (validationDetails.valueMissing) {
              return "Nomor telepon harus diisi";
            }

            if (validationDetails.customError) {
              return validationErrors[0];
            }

            return;
          }}
          validate={(value) => {
            if (value && !isValidPhoneNumber(value)) {
              return "Nomor telepon tidak valid. Pastikan diawali dengan 0 dan berisi 9-13 digit angka.";
            }
          }}
        />

        <Avatar
          size="lg"
          src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
        />
        <Input
          label="Foto profil"
          labelPlacement="outside"
          type="file"
          accept="image/png, image/jpg, image/jpeg"
        />

        <Button
          className="w-full mt-2"
          type="submit"
          color="primary"
        >
          Simpan
        </Button>
      </Form>
    </main>
  );
}
