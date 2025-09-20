import { getEmail, verifyOtp } from "../lib/email-otp";
import { useForm } from "react-hook-form";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../Common/Button";
import toast from "react-hot-toast";
import useThrottle from "../Hooks/useThrottle";

export default function LoginForm() {
  const [otp, setOtp] = useState([...Array(6)].fill(""));
  const { register, handleSubmit, formState, watch } = useForm({
    mode: "onChange",
  });
  const focusOtpRef = useRef([]);
  const navigate = useNavigate();
  const otpButton = useThrottle(async () => {
    try {
      toast.success("OTP sent to your given mail id");
      await getEmail(email);
      if (focusOtpRef.current[0]) {
        focusOtpRef.current[0].focus();
      }
    } catch (err) {
      toast.error("Invalid email id. Please verify.");
    }
  }, 60000);

  const email = watch("email");

  const otpLength = 6;

  const isValidEmail = email?.length > 0 ? true : false;
  const isOtpValid = otp?.every((element) => element === "") ? false : true;

  const handleGetOtp = (event) => {
    event.preventDefault();
    otpButton();
  };

  const onSubmit = async (data) => {
    console.log(data);
    const sentOtp = otp.join("");
    console.log(sentOtp);

    try {
      await verifyOtp(email, sentOtp);
      toast.success("OTP verified. Welcome!!");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Wrong OTP. Enter again.");
    }
  };

  const handleOtp = (event, index) => {
    const digit = event.target.value;

    if (!/^\d*$/.test(digit)) return;

    const updatedOtp = otp.map((ele, ind) => (ind === index ? digit : ele));
    setOtp(updatedOtp);

    if (digit && index < otpLength - 1) {
      focusOtpRef.current[index + 1].focus();
    }
  };

  const handleKeyPress = (event, index) => {
    if (event.key === "Backspace" && index > 0 && !otp[index]) {
      focusOtpRef.current[index - 1].focus();
    }
  };

  return (
    <>
      <form
        className="h-full w-full flex-col items-center justify-center"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="space-y-5 sm:grid sm:grid-rows-3 sm:gap-3">
          <div className="flex flex-col gap-1 sm:grid sm:grid-cols-[100px_400px] sm:items-center">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              autoFocus={true}
              id="email"
              name="email"
              className="h-8 rounded-lg bg-gray-50 px-3 py-2 sm:h-10"
              {...register("email", {
                required: "Email is required",
              })}
            />
          </div>

          <Button
            placed="otpButton"
            disabled={!isValidEmail}
            onClick={(event) => handleGetOtp(event)}
          >
            Send OTP
          </Button>

          <div className="flex flex-col gap-1 sm:grid sm:grid-cols-[100px_400px] sm:items-center">
            <label htmlFor="otp">OTP</label>
            <section className="flex gap-2">
              {otp?.map((element, index) => {
                return (
                  <input
                    key={index}
                    ref={(input) => (focusOtpRef.current[index] = input)}
                    type="text"
                    className="h-8 w-10 rounded-xl bg-gray-50 px-3 py-2 text-center disabled:opacity-50 sm:h-10 sm:w-12"
                    onChange={(event) => handleOtp(event, index)}
                    onKeyDown={(event) => handleKeyPress(event, index)}
                    disabled={!isValidEmail}
                    maxLength={1}
                    value={element}
                  />
                );
              })}
            </section>
          </div>
        </div>

        <Button
          type="submit"
          placed="loginButton"
          onClick={onSubmit}
          disabled={!isOtpValid}
        >
          Login
        </Button>
      </form>
    </>
  );
}
