import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Empty, EmptyTitle, EmptyDescription, EmptyContent } from '@/components/ui/empty';
import { getContact } from '@/features/admin/server/contact/get-contact';
import { Mail, Phone, Edit2 } from 'lucide-react';
import EditContactDialog from './edit-contact';

const ContactTab = async () => {
  const result = await getContact();

  if (!result.data?.success || !result.data?.payload) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Contact Information</h2>
            <p className="text-muted-foreground">
              Manage your organization&apos;s contact details
            </p>
          </div>
          <EditContactDialog contact={null}>
            <Button>
              <Edit2 className="mr-2 h-4 w-4" />
              Add Contact Info
            </Button>
          </EditContactDialog>
        </div>

        <Empty>
          <EmptyTitle>No contact information found</EmptyTitle>
          <EmptyDescription>
            Add your organization&apos;s contact details to help visitors reach you.
          </EmptyDescription>
          <EmptyContent>
            <EditContactDialog contact={null}>
              <Button>Add Contact Info</Button>
            </EditContactDialog>
          </EmptyContent>
        </Empty>
      </div>
    );
  }

  const contact = result.data.payload;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Contact Information</h2>
          <p className="text-muted-foreground">
            Manage your organization&apos;s contact details
          </p>
        </div>
        <EditContactDialog contact={contact}>
          <Button variant="outline">
            <Edit2 className="mr-2 h-4 w-4" />
            Edit Contact Info
          </Button>
        </EditContactDialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Email Addresses
            </CardTitle>
            <CardDescription>
              Official and support email contacts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Official Email
              </label>
              <p className="text-sm font-mono">{contact.officialEmail}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Support Email
              </label>
              <p className="text-sm font-mono">{contact.supportEmail}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Contact Details
            </CardTitle>
            <CardDescription>
              Phone and office hours information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Support Phone
              </label>
              <p className="text-sm">
                {contact.supportPhone || "Not provided"}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Office Hours
              </label>
              <p className="text-sm">
                {contact.officeHours || "Not specified"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ContactTab;