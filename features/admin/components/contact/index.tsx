import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Empty, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia } from '@/components/ui/empty';
import { getContact } from '@/features/admin/server/contact/get-contact';
import { Mail, Phone, Edit2, Clock, Headphones } from 'lucide-react';
import EditContactDialog from './edit-contact';

const ContactTab = async () => {
  const result = await getContact();

  if (!result.data?.success || !result.data?.payload) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl md:text-3xl font-bold tracking-tight">Contact Information</h2>
            <p className="text-muted-foreground mt-1">
              BITSA contact details
            </p>
          </div>
          <EditContactDialog contact={null}>
            <Button size="lg" className="w-full sm:w-auto">
              <Edit2 className="mr-2 h-4 w-4" />
              Add Contact Info
            </Button>
          </EditContactDialog>
        </div>

        <Empty>
          <EmptyMedia variant="icon">
            <Headphones className="h-6 w-6" />
          </EmptyMedia>
          <EmptyTitle>No contact information found</EmptyTitle>
          <EmptyDescription>
            Add contact details to help website visitors reach BITSA.
          </EmptyDescription>
          <EmptyContent>
            <EditContactDialog contact={null}>
              <Button size="lg">
                <Edit2 className="mr-2 h-4 w-4" />
                Add Contact Info
              </Button>
            </EditContactDialog>
          </EmptyContent>
        </Empty>
      </div>
    );
  }

  const contact = result.data.payload;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Contact Information</h2>
          <p className="text-muted-foreground mt-1">
            BITSA contact details
          </p>
        </div>
        <EditContactDialog contact={contact}>
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            <Edit2 className="mr-2 h-4 w-4" />
            Edit Contact Info
          </Button>
        </EditContactDialog>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Email Card */}
        <Card className="border-2 hover:border-primary/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-xl">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              Email Addresses
            </CardTitle>
            <CardDescription>
              Official and support email contacts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <label className="text-sm font-semibold text-foreground">
                  Official Email
                </label>
              </div>
              <div className="pl-6">
                <a
                  href={`mailto:${contact.officialEmail}`}
                  className="text-sm font-mono text-primary hover:underline break-all"
                >
                  {contact.officialEmail}
                </a>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Headphones className="h-4 w-4 text-muted-foreground" />
                <label className="text-sm font-semibold text-foreground">
                  Support Email
                </label>
              </div>
              <div className="pl-6">
                <a
                  href={`mailto:${contact.supportEmail}`}
                  className="text-sm font-mono text-primary hover:underline break-all"
                >
                  {contact.supportEmail}
                </a>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Details Card */}
        <Card className="border-2 hover:border-primary/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-xl">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              Contact Details
            </CardTitle>
            <CardDescription>
              Phone and office hours information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <label className="text-sm font-semibold text-foreground">
                  Support Phone
                </label>
              </div>
              <div className="pl-6">
                {contact.supportPhone ? (
                  <a
                    href={`tel:${contact.supportPhone}`}
                    className="text-sm text-primary hover:underline"
                  >
                    {contact.supportPhone}
                  </a>
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    Not provided
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <label className="text-sm font-semibold text-foreground">
                  Office Hours
                </label>
              </div>
              <div className="pl-6">
                {contact.officeHours ? (
                  <p className="text-sm text-foreground whitespace-pre-line">
                    {contact.officeHours}
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    Not specified
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ContactTab;