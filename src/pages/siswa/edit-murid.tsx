import Line from "@/components/Line";
import { Avatar, Button, Form, Input, Radio, RadioGroup } from "@heroui/react";
import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";

type SubmitError = { name?: string };

export default function EditMuridPage() {
  const [namaLengkap, setNameLengkap] = useState("Ahmad Suryadi");
  const [alamat, setAlamat] = useState("Jalan Pepaya no.15");
  const [submitErrors, setSubmitErrors] = useState<SubmitError>({});
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    navigate("/murid");
    e.preventDefault();
  };

  return (
    <main>
      <h1 className="font-semibold text-3xl py-4">Edit Murid</h1>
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

        <Avatar
          size="lg"
          src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
        />

        <Input
          accept="image/png, image/jpg, image/jpeg"
          label="Foto profil"
          labelPlacement="outside"
          type="file"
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
