"use client";
import {useState,useEffect} from 'react'
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import AppErrorBoundary from "./AppErrorBoundary";
import { createQueryClient } from "@/lib/react-query";

function Providers({ children }: { children: React.ReactNode }) {
  const[mounted,setMounted] = useState(false);
  const [queryClient] = useState(
    () => createQueryClient()
  );
  useEffect(() => setMounted(true), []);
  const content = mounted ? (
    <ThemeProvider attribute='class'>{children}</ThemeProvider>
  ) : (
    children
  );

  return (
    <QueryClientProvider client={queryClient}>
      <AppErrorBoundary>{content}</AppErrorBoundary>
    </QueryClientProvider>
  );
}

export default Providers;
