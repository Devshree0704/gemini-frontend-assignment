import React from "react";
import LoginForm from "./LoginForm";

export default function Login() {
  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center">
      <header>
        <p className="text-2xl font-semibold">
          Login to <span className="text-4xl">Talkin'...</span>
        </p>
      </header>
      <main className="m-5 max-h-fit max-w-fit rounded-xl bg-gray-400 p-5 sm:max-h-fit sm:max-w-fit dark:bg-gray-400">
        <LoginForm />
      </main>
    </div>
  );
}
