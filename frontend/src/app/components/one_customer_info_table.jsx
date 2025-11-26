import Link from "next/link";

export default function OneCustomerInfoTable({
  customer_id,
  customer_name,
  age,
  gender,
}) {
  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="p-2">{customer_id}</td>
      <td className="p-2">{customer_name}</td>
      <td className="p-2">{age}</td>
      <td className="p-2">{gender}</td>

      {/* 操作ボタンまとめて1セル */}
      <td className="p-2 flex justify-center gap-4">
        <Link href={`/allcustomers/read/${customer_id}`}>
          <button className="btn btn-xs bg-red-200 w-16 hover:bg-red-300 text-black border-0">
            Read
          </button>
        </Link>
        <Link href={`/allcustomers/update/${customer_id}`}>
          <button className="btn btn-xs bg-red-200 w-16 hover:bg-red-300 text-black border-0">
            Update
          </button>
        </Link>
        <Link href={`/allcustomers/delete/${customer_id}`}>
          <button className="btn btn-xs bg-red-400 w-16 hover:bg-red-500 text-black border-0">
            Delete
          </button>
        </Link>
      </td>
    </tr>
  );
}
