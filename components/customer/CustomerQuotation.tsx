interface Props {
  customer: any;
}

export default function CustomerQuotation({
  customer,
}: Props) {
  const budget = Number(customer?.budget || 0);

  return (
    <div className="border rounded-xl p-6 bg-white shadow-sm">

      <h2 className="text-xl font-bold">
        Latest Quotation
      </h2>

      <p className="text-gray-500 mt-1">
        Estimated project budget
      </p>

      <h1 className="text-4xl mt-6 font-bold text-blue-600">
        ₹{budget.toLocaleString("en-IN")}
      </h1>

      <div className="mt-6 space-y-3">

        <div className="flex justify-between">
          <span className="text-gray-500">
            Status
          </span>

          <span className="font-semibold text-green-600">
            {customer.status}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">
            Company
          </span>

          <span className="font-semibold">
            {customer.company || "-"}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">
            Industry
          </span>

          <span className="font-semibold">
            {customer.industry || "-"}
          </span>
        </div>

      </div>

      <button
        className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition"
      >
        📄 Download Quotation
      </button>

    </div>
  );
}