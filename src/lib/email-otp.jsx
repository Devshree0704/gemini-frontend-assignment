import { supabase } from "./supabase";

export async function getEmail(email) {
  const { data, error } = await supabase.auth.signInWithOtp({
    email: email,
    options: {
      // set this to false if you do not want the user to be automatically signed up
      shouldCreateUser: true,
    },
  });
  console.log(data);

  if (error) {
    throw new Error("Invalid Email");
  }
}

export async function verifyOtp(email, token) {
  const { data, error } = await supabase.auth.verifyOtp({
    email,
    token,
    type: "email",
  });
  console.log("data:", data);
  if (error) {
    throw new Error("Error");
  }
}
