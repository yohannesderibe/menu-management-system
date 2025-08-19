import React from "react";

const Table: React.FC = () => {
  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-2">Recent Transactions</h2>
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr>
            <th className="py-2 px-4">ID</th>
            <th className="py-2 px-4">Item</th>
            <th className="py-2 px-4">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t">
            <td className="py-2 px-4">1</td>
            <td className="py-2 px-4">Burger</td>
            <td className="py-2 px-4">$5</td>
          </tr>
          <tr className="border-t">
            <td className="py-2 px-4">2</td>
            <td className="py-2 px-4">Pizza</td>
            <td className="py-2 px-4">$8</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Table;
