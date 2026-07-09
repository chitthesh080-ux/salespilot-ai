import AddCustomerDialog from "@/components/customers/AddCustomerDialog";
import CustomerTable from "@/components/customers/CustomerTable";

export default function CustomersPage() {
  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Customers
        </h1>

        <AddCustomerDialog />

      </div>

      <CustomerTable />

    </div>
  );
}