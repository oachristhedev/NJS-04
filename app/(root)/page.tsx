import React from "react";
import "../globals.css";

export default function LandingPage() {
  return (
    <>
      <header className="flex w-[100%] justify-between items-center px-[5vw] bg-[#141414]">
        <h2 className="flex text-gray-100">Logo</h2>
        <ul className="flex text-gray-100 text-[18px] gap-15">
          <li>
            <a href="">Link</a>
          </li>
          <li>
            <a href="">Link</a>
          </li>
          <li>
            <a href="">Link</a>
          </li>
          <li>
            <a href="">Link</a>
          </li>
        </ul>
      </header>
      <main className="flex flex-col gap-5 h-screen px-[5vw] bg-[#141414]">
        {/* Page 01 */}
        <section className="flex h-screen flex-col justify-end">
          <div className="flex gap-15 items-center">
            <button className="px-6 py-2 text-[20px] text-gray-100 border-1 border-gray-100">Call to Action</button>
            <p className="text-[20px] text-gray-100">Lorem ipsum dolor sit amet consectetur adipisicing elit. At, dolore.</p>
          </div>
          <h1 className="flex uppercase font-semibold text-[#ff4718]">Header</h1>
        </section>
        {/* Page 02 */}
        <section></section>
        {/* Page 03 */}
        <section></section>
        {/* Page 04 */}
        <section></section>
        {/* Page 05 */}
        <section></section>
        {/* Page 06 */}
        <section></section>
        {/* Page 07 */}
        <section></section>
      </main>
      <footer className="flex flex-col justify-between h-full pt-10 px-[5vw] border-t-1 border-gray-100 bg-[#141414]">
        <div className="flex">
        <div className="flex flex-1 h-full">
          <h2 className="flex text-gray-100 leading-none">Logo</h2>
        </div>
        <div className="flex flex-2">
          <ul className="flex gap-15 h-full text-gray-100">
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
          </ul>
        </div>
        <div className="flex flex-1 text-gray-100 justify-end">
          <p className="flex h-full ">Lorem, ipsum dolor.</p>
        </div>
        </div>
        <div className="flex h-full text-[240px] uppercase font-semibold text-gray-100/20 ">Footer</div>
      </footer>
    </>
  );
}
