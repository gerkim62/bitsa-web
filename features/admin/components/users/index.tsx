
import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/formaters";
import SearchInput from "@/shared/search/component";
import Pagination from "@/shared/pagination/component";
import RoleSelector from "./role-selector";
import { Users, User, CheckCircle, XCircle, Info } from "lucide-react";
import { Credenza, CredenzaContent, CredenzaTrigger, CredenzaHeader, CredenzaTitle, CredenzaBody } from "@/components/credenza";

interface User {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "REGULAR";
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
  _count: {
    articles: number;
  };
}

interface UsersTableProps {
  users: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  searchParams: Record<string, string | string[] | undefined>;
}

// Dialog component for showing user details
const UserDetailsDialog = ({ user, children }: { user: User; children: React.ReactNode }) => (
  <Credenza>
    <CredenzaTrigger asChild>
      {children}
    </CredenzaTrigger>
    <CredenzaContent className="max-h-[90vh] sm:h-auto sm:max-w-md">
      <CredenzaHeader>
        <CredenzaTitle>{user.name}</CredenzaTitle>
      </CredenzaHeader>
      <CredenzaBody className="flex-1 overflow-y-auto pb-6 sm:pb-0 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
          <div>
            <div className="font-medium text-foreground">{user.name}</div>
            <div className="text-sm text-muted-foreground">{user.email}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-medium mb-1">Role</p>
            <Badge variant={user.role === "ADMIN" ? "default" : "secondary"}>
              {user.role}
            </Badge>
          </div>
          <div>
            <p className="text-sm font-medium mb-1">Status</p>
            <Badge variant={user.emailVerified ? "default" : "secondary"}>
              {user.emailVerified ? (
                <>
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Verified
                </>
              ) : (
                <>
                  <XCircle className="h-3 w-3 mr-1" />
                  Unverified
                </>
              )}
            </Badge>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-1">Articles Written</p>
          <p className="text-lg font-semibold">{user._count.articles}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium mb-1">Created</p>
            <p className="text-muted-foreground">{formatDateTime(user.createdAt)}</p>
          </div>
          <div>
            <p className="font-medium mb-1">Last Updated</p>
            <p className="text-muted-foreground">{formatDateTime(user.updatedAt)}</p>
          </div>
        </div>
      </CredenzaBody>
    </CredenzaContent>
  </Credenza>
);

const UsersTable = ({ users, pagination, searchParams }: UsersTableProps) => {

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <Users className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-foreground">Users</h1>
          </div>
          <p className="text-muted-foreground ml-15">
            Manage user accounts and permissions
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <SearchInput placeholder="Search users by name or email..." />
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead className="min-w-[150px]">Role</TableHead>
              <TableHead className="hidden sm:table-cell">Status</TableHead>
              <TableHead>Articles</TableHead>
              <TableHead className="hidden sm:table-cell">Created</TableHead>
              <TableHead className="hidden sm:table-cell">Updated</TableHead>
              <TableHead className="sm:hidden">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-12">
                  <div className="flex flex-col items-center gap-3">
                    <Users className="h-12 w-12 text-muted-foreground" />
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">No users found</h3>
                      <p className="text-sm text-muted-foreground">
                        Try adjusting your search criteria
                      </p>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{user.name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <RoleSelector userId={user.id} currentRole={user.role} />
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant={user.emailVerified ? "default" : "secondary"}>
                      {user.emailVerified ? (
                        <>
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Verified
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3 w-3 mr-1" />
                          Unverified
                        </>
                      )}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium">{user._count.articles}</span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">
                    {formatDateTime(user.createdAt)}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">
                    {formatDateTime(user.updatedAt)}
                  </TableCell>
                  <TableCell className="sm:hidden">
                    <UserDetailsDialog user={user}>
                      <button className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                        <Info className="w-3 h-3" />
                        Details
                      </button>
                    </UserDetailsDialog>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {pagination && (
        <div className="flex justify-center">
          <Pagination {...pagination} existingSearchParams={searchParams} />
        </div>
      )}
    </div>
  );
};

export default UsersTable;