import { supabase } from './supabase';

// 🔐 Fungsi Login pakai email & password
export const signInWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  return { data, error };
};

// 📝 Fungsi Register akun baru
export const signUpWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  return { data, error };
};

// 🚪 Fungsi Logout
export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

// 🔁 Cek sesi login aktif atau tidak
export const getCurrentSession = async () => {
  const { data, error } = await supabase.auth.getSession();
  return { data, error };
};
