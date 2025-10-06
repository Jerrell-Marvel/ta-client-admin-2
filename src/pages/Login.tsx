import { EyeFilledIcon, EyeSlashFilledIcon } from "@/components/icons/EyeIcon";
import Line from "@/components/Line";
import { Button, Form, Input } from "@heroui/react";
import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [isPasswordVisible, setisPasswordVisible] = useState(false);
  const toggleVisibility = () => setisPasswordVisible(!isPasswordVisible);

  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    navigate("/");

    console.log(username, password);
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <Form
        className="shadow-xl rounded-lg flex flex-col gap-4 w-1/2 p-8 items-center"
        onSubmit={handleSubmit}
      >
        <h1 className="font-semibold text-xl">LOGIN</h1>
        <Input
          label="Username"
          placeholder="Masukkan username"
          value={username}
          onValueChange={setUsername}
          isRequired
          variant="bordered"
          errorMessage={({ validationDetails }) => {
            if (validationDetails.valueMissing) {
              return "Username harus diisi";
            }
          }}
        />

        <Input
          endContent={
            <button
              aria-label="toggle password visibility"
              className="focus:outline-none"
              type="button"
              onClick={toggleVisibility}
            >
              {isPasswordVisible ? <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" /> : <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />}
            </button>
          }
          label="Password"
          placeholder="Enter your password"
          type={isPasswordVisible ? "text" : "password"}
          variant="bordered"
          onValueChange={setPassword}
          value={password}
          isRequired
          errorMessage={({ validationDetails }) => {
            if (validationDetails.valueMissing) {
              return "Password harus diisi";
            }
          }}
        />

        <Button
          className="w-full"
          type="submit"
          color="primary"
        >
          Login
        </Button>
      </Form>
    </div>
  );
}
