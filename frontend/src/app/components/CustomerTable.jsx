import OneCustomerInfoTable from "./one_customer_info_table.jsx";

export default function CustomerTable({ customers }) {
  return (
    <table className="table w-full border border-gray-300">
      <thead>
        <tr className="bg-red-600 text-white">
          <th className="p-2 w-1/7">顧客ID</th>
          <th className="p-2 w-1/7">顧客名</th>
          <th className="p-2 w-1/7">年齢</th>
          <th className="p-2 w-1/7">性別</th>
          <th className="p-2 w-3/7 text-center">操作</th>
        </tr>
      </thead>

      <tbody>
        {customers.map((c, index) => (
          <OneCustomerInfoTable
            key={index}
            index={index}
            {...c}   // customer_id / customer_name / age / gender をまとめて展開
          />
        ))}
      </tbody>
    </table>
  );
}
