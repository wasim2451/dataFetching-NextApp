import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";
import pikachu from '../public/pikachu.jpg'
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <>
        <h3>This is Home Page</h3>
        <Image 
            src={pikachu}
            alt="Pikachu"
            width={400}
            height={500}
            priority
        />
        <Image
            src={`https://images.prismic.io/intuzwebsite/4fadf81b-546a-4075-87de-549d1e72cf1f_Banner.png?auto=compress,format`}
            alt="NextJs Image"
            width={1000}
            height={500}
            // fill
            objectFit="cover"
            priority
            placeholder="blur"
            blurDataURL="https://www.elegantthemes.com/blog/wp-content/uploads/2022/01/lazy-loading.png"
        />
    </>
  );
}
