interface Props {
  customers: any[];
}

export default function TopCustomers({
  customers,
}: Props) {
  return (
    <div className="rounded-xl border bg-white shadow-sm p-6">

      <h2 className="text-2xl font-bold mb-6">
        🏆 Top Customers
      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="text-left py-3">
              Name
            </th>

            <th className="text-left">
              Company
            </th>

            <th className="text-left">
              Budget
            </th>

            <th className="text-left">
              Score
            </th>

          </tr>

        </thead>

        <tbody>

          {customers.map((c) => (

            <tr
              key={c.name}
              className="border-b"
            >

              <td className="py-3">
                {c.name}
              </td>

              <td>
                {c.company}
              </td>

              <td>
                ₹{Number(
                  c.budget || 0
                ).toLocaleString()}
              </td>

              <td>
                {c.leadScore}/100
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}