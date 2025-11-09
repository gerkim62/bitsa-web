"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAction } from "next-safe-action/hooks";
import { updateUserRole } from "../../actions/users/update-user-role";
import { Shield, User } from "lucide-react";
import { toast } from "sonner";

interface RoleSelectorProps {
  userId: string;
  currentRole: "ADMIN" | "REGULAR";
}

const RoleSelector = ({ userId, currentRole }: RoleSelectorProps) => {
  const { execute, isExecuting } = useAction(updateUserRole, {
    onSuccess: ({ data }) => {
      if (data?.success && data.payload) {
        toast.success(data.message || `User role updated successfully.`);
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
    <Select
      value={currentRole}
      onValueChange={handleRoleChange}
      disabled={isExecuting}
    >
      <SelectTrigger className="w-24">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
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
  );
};

export default RoleSelector;