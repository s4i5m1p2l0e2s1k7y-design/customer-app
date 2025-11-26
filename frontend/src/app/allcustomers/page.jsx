"use client";
import OneCustomerInfoCard from "@/app/components/one_customer_info_card.jsx";
import Link from "next/link";
import { useEffect, useState } from "react";
import fetchCustomers from "./fetchCustomers";
import CustomerTable from "../components/CustomerTable";

export default function Page() {
  const [customerInfos, setCustomerInfos] = useState([]);

  useEffect(() => {
    const fetchAndSetCustomer = async () => {
      const customerData = await fetchCustomers();
      setCustomerInfos(customerData);
    };
    fetchAndSetCustomer();
  }, []);

  return (
    <>
      <div className="title-bar p-4 border-b border-gray-300 pb-2 bg-red-600">
        <h1 className="text-4xl font-bold text-center text-white mb-2">顧客リスト</h1>
      </div>
      <div className="p-1">
        <Link href="/allcustomers/create" prefetch={false}>
        <button
          className="
            btn btn-neutral
            fixed bottom-12 right-12 md:bottom-16 md:right-16
            bg-red-500 text-white
            hover:bg-red-600
            w-14 h-14 md:w-16 md:h-16
            rounded-full
            text-3xl
            border-0
            shadow-lg
          "
        >
          ＋
        </button>
      </Link>
      </div>

      {customerInfos.length > 0 ? (
        <div className="p-4">
              <CustomerTable customers={customerInfos} />
        </div>
      ) : (
        <div className="text-center p-4">
          <p>顧客情報がありません。</p>
        </div>
      )}
    </>
  );
}