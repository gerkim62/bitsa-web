"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAction } from "next-safe-action/hooks";
import { updateUserRole } from "../../actions/users/update-user-role";
import { Shield, User } from "lucide-react";
import { toast } from "sonner";
import { LoadingSwap } from "@/components/ui/loading-swap";

interface RoleSelectorProps {
  userId: string;
  currentRole: "ADMIN" | "REGULAR";
}

const RoleSelector = ({ userId, currentRole }: RoleSelectorProps) => {
  const { execute, isPending } = useAction(updateUserRole, {
    onSuccess: ({ data }) => {
      if (data?.success && data.payload) {
        toast.success(data.message || `User role updated successfully.`);
      } else {
        toast.error(data?.message || "Failed to update user role.");
      }
    },
    onError: ({ error }) => {
      if (error.serverError) {
        toast.error(error.serverError);
      } else {
        toast.error("Failed to update user role.");
      }
    },
  });

  const handleRoleChange = (newRole: "ADMIN" | "REGULAR") => {
    if (newRole === currentRole) return;
    execute({ userId, role: newRole });
  };

  return (
    <LoadingSwap isLoading={isPending}>
      <Select
        value={currentRole}
        onValueChange={handleRoleChange}
      >
        <SelectTrigger className="w-30">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="">
          <SelectItem value="ADMIN">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Admin
            </div>
          </SelectItem>
          <SelectItem value="REGULAR">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Regular
            </div>
          </SelectItem>
        </SelectContent>
      </Select>
    </LoadingSwap>
  );
};

export default RoleSelector;