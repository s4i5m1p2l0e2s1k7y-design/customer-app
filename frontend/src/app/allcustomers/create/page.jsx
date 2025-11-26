"use client";
import { useRef } from "react";
import { useRouter } from "next/navigation";

import createCustomer from "./createCustomer";

export default function CreatePage() {
  const formRef = useRef();
  const router = useRouter();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(formRef.current);
    await createCustomer(formData);
    router.push(`./create/confirm?customer_id=${formData.get("customer_id")}`);
  };

  return (
    <>
      <div className="card bordered bg-white border-red-200 border-2 max-w-md m-4 text-black">
        新規ユーザー作成画面
        <div className="m-4 card bordered bg-red-200 duration-200 hover:border-r-red text-black">
          <form ref={formRef} onSubmit={handleSubmit}>
            <div className="card-body">
              <h2 className="card-title">
              <p>
                <input
                  type="text"
                  name="customer_name"
                  placeholder="桃太郎"
                  className="input input-bordered"
                />
              </p>
              </h2>
              <p>
                Customer ID:
                <input
                  type="text"
                  name="customer_id"
                  placeholder="C030"
                  className="input input-bordered"
                />
              </p>
              <p>
                Age:
                <input
                  type="number"
                  name="age"
                  placeholder="30"
                  className="input input-bordered"
                />
              </p>
              <p>
                Gender:
                <input
                  type="text"
                  name="gender"
                  placeholder="女"
                  className="input input-bordered"
                />
              </p>
            </div>
            <div className="flex justify-center">
              <button type="submit" className="btn btn-primary m-4 text-2xl bg-red-700 text-red-100 hover:bg-red-600 hover:text-white border-0">
                作成
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
