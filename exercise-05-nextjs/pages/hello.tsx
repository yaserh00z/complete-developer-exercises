import type { NextPage } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";

const Hello: NextPage = () => {
  return (
    <main>
      <Head>
        <title>Hello World Page Title</title>
        <meta property="og:title" content="Hello World" key="title" />
      </Head>

      <div>Hello World!</div>
      <div>
        Use the HTML anchor for an{" "}
        <a href="https://nostarch.com">external link</a> and the Link
        component for an <Link href="/components/weather">internal page</Link>.
      </div>
      <Image src="/weather.svg" alt="Sunny weather" width={72} height={72} />
    </main>
  );
};

export default Hello;
