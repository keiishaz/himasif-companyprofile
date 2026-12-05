import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PublicDetail } from "@/components/PublicDetail";
import { getPublicContent } from "@/lib/public-content";
import { siteUrl } from "../../site-url";

async function getArticle({ params }: PageProps<"/kegiatan/[id]">) {
  const { id } = await params;
  const { activities, organization } = await getPublicContent();
  const activity = activities.find((item) => item.id === id);
  if (!activity) notFound();
  return { activity, organization };
}

export async function generateMetadata(props: PageProps<"/kegiatan/[id]">): Promise<Metadata> {
  const { activity } = await getArticle(props);
  return {
    title: `${activity.title} — HIMASIF`,
    description: activity.description,
    ...(siteUrl && { alternates: { canonical: `/kegiatan/${activity.id}` } }),
  };
}

export default async function ActivityPage(props: PageProps<"/kegiatan/[id]">) {
  const { activity, organization } = await getArticle(props);
  const { title, category, date, description, body, image, alt, url } = activity;

  return (
    <PublicDetail section="kegiatan" profile={organization}>
      <article className="news-article">
        <header className="detail-heading">
          <div className="activity-meta">
            <span>{category}</span>
            {date && <time dateTime={date}>{new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date))}</time>}
          </div>
          <h1>{title}</h1>
          <p className="detail-lead">{description}</p>
        </header>
        {image && (
          <Image className="news-image" src={image} alt={alt ?? ""} width={1120} height={700}
            sizes="(max-width: 880px) 92vw, 820px" unoptimized={image.startsWith("/media/")} />
        )}
        {body && (
          <div className="news-body">
            {body.split(/\r?\n[\t ]*\r?\n/).map((paragraph, index) => paragraph.trim() && <p key={index}>{paragraph.trim()}</p>)}
          </div>
        )}
        {url && <a className="text-button news-source" href={url}>Sumber liputan <ArrowUpRight size={16} aria-hidden="true" /></a>}
      </article>
    </PublicDetail>
  );
}
