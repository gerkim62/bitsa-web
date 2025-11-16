import React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Mail, User, Phone } from 'lucide-react';
import { getContactInfo } from '@/features/contact/server/get-contact-info';
import { getLeadership } from '@/features/contact/server/get-leadership';
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from '@/components/ui/empty';
import Pagination from '@/shared/pagination/component';
import { contactSearchParamsCache } from '@/features/contact/search-params/contact-search-params';

export const dynamic = "force-dynamic";

interface ContactPageProps {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function BITSAContactPage({ searchParams }: ContactPageProps) {
	const resolvedSearchParams = await searchParams;
	const parsedParams = contactSearchParamsCache.parse(resolvedSearchParams);
	const filters = {
		page: parsedParams.page,
		limit: parsedParams.limit,
	};
	const contactResult = await getContactInfo({});
	const contactInfo = contactResult?.data?.success ? contactResult.data.payload : null;

	const leadershipResult = await getLeadership(filters);
	const leadership = leadershipResult?.data?.success ? leadershipResult.data.payload : [];
	const pagination = leadershipResult?.data?.pagination;

  return (
    <div className="min-h-screen bg-background">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="relative container mx-auto px-4 py-6 md:py-12 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block mb-4">
            <Badge variant="secondary" className="text-sm px-6 py-2">
              Contact Us
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Let&apos;s Connect
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Have questions or want to collaborate? The BITSA team is here to help you succeed.
          </p>
        </div>

        {/* Official Email Section */}
        <div className="mb-12 md:mb-20">
          {contactInfo ? (
            <div className="max-w-4xl mx-auto bg-card backdrop-blur-sm rounded-3xl p-6 md:p-10 shadow-2xl border hover:shadow-3xl transition-all duration-200">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                <div className="shrink-0 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                  <Mail className="h-8 w-8 text-primary-foreground" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col md:flex-row md:items-center gap-3 mb-3">
                    <h2 className="text-xl md:text-2xl font-bold text-foreground">Official Contact</h2>
                    <Badge className="w-fit mx-auto md:mx-0">Primary</Badge>
                  </div>
                  <p className="text-muted-foreground mb-6">For general inquiries, collaborations, and official communications</p>
                  <Link
                    href={`mailto:${contactInfo.officialEmail}`}
                    className="text-xl md:text-2xl font-bold text-primary hover:underline transition-all inline-block break-all"
                  >
                    {contactInfo.officialEmail}
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <Empty>
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Mail className="h-8 w-8" />
                  </EmptyMedia>
                  <EmptyTitle>Contact Information Not Available</EmptyTitle>
                  <EmptyDescription>
                    Official contact details have not been set up yet. Please check back later or contact us through alternative means.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </div>
          )}
        </div>

        {/* Leadership Section */}
        <div className="mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Leadership Team
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          {leadership.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-6 md:gap-10 max-w-5xl mx-auto">
              {leadership.map((member) => (
                <div
                  key={member.id}
                  className="group relative bg-card backdrop-blur-sm rounded-3xl p-6 shadow-xl border hover:shadow-2xl transition-all duration-200"
                >
                  {/* Decorative gradient border effect */}
                  <div className="absolute inset-0 rounded-3xl bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10"></div>

                  <div className="flex flex-col items-center text-center">
                    {/* Profile Image/Avatar */}
                    {member.imageUrl ? (
                      <img
                        src={member.imageUrl}
                        alt={member.name}
                        className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-background shadow-xl mb-6"
                      />
                    ) : (
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-primary flex items-center justify-center mb-6 shadow-xl">
                        <User className="h-12 w-12 md:h-16 md:w-16 text-primary-foreground" />
                      </div>
                    )}

                    {/* Name and Role */}
                    <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
                      {member.name}
                    </h3>
                    <Badge variant="secondary" className="text-sm mb-6 px-4 py-1">
                      {member.role}
                    </Badge>

                    {/* Phone Number */}
                    {member.phone && (
                      <div className="w-full bg-muted rounded-2xl p-4 hover:bg-muted/80 transition-all duration-200">
                        <div className="flex items-center justify-center gap-3 mb-2">
                          <Phone className="h-5 w-5 text-primary" />
                          <span className="text-sm font-medium text-muted-foreground">Direct Line</span>
                        </div>
                        <Link
                          href={`tel:${member.phone.replace(/\s/g, '')}`}
                          className="text-lg md:text-xl font-bold text-foreground hover:text-primary transition-colors block"
                        >
                          {member.phone}
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <Empty>
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <User className="h-8 w-8" />
                  </EmptyMedia>
                  <EmptyTitle>No Leadership Team Available</EmptyTitle>
                  <EmptyDescription>
                    The leadership team information has not been set up yet. Please check back later for team member details.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </div>
          )}

          {/* Pagination */}
          {pagination && (
            <div className="flex justify-center">
              <Pagination {...pagination} existingSearchParams={resolvedSearchParams} />
            </div>
          )}
        </div>

        {/* Office Hours Footer */}
        {contactInfo?.officeHours && (
          <div className="mt-12 md:mt-20 text-center">
            <div className="inline-block bg-primary rounded-3xl px-10 py-8 shadow-2xl">
              <h3 className="text-xl md:text-2xl font-bold text-primary-foreground mb-4">Office Hours</h3>
              <p className="text-base text-primary-foreground/90 mb-2 whitespace-pre-line">{contactInfo.officeHours}</p>
              <p className="text-sm text-primary-foreground/70">We&apos;ll aim to respond to all inquiries quickly.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}