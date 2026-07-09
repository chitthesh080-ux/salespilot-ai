"use client";

import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCustomer } from "@/services/customer";

export default function DeleteCustomerButton({
  id,
}: {
  id: string;
}) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: deleteCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["customers"],
      });
    },
  });

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={() => mutation.mutate(id)}
    >
      Delete
    </Button>
  );
}