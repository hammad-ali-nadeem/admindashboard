import React from "react";

export default function SidebarWidget() {
  return (
    <div
      className={`
        mx-auto mb-10 w-full max-w-60 rounded-2xl bg-gray-50 px-4 py-5 text-center dark:bg-white/[0.03]`}
    >
      <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
        Made by Hammad Ali Nadeem
      </h3>
      <p className="mb-4 text-gray-500 text-theme-sm dark:text-gray-400">
        For contact email me at hammadsam@gmail.com or 
      </p>
      <a
        href="https://wa.me/923349661753"
        target="_blank"
        rel="nofollow"
        className="flex items-center justify-center p-3 font-medium text-white rounded-lg bg-green-500 text-theme-sm hover:bg-green-600"
      >
        Contact on Whatsapp
      </a>
    </div>
  );
}
