import { getSite, listPosters } from '@/lib/store';
import { lmsLink } from '@/lib/lms';
import WarmTutorHeader from '@/components/landing/WarmTutorHeader';
import PageHeroBanner from '@/components/landing/PageHeroBanner';
import ArticlesCatalogClient from '@/components/articles/ArticlesCatalogClient';
import ConsultCtaBanner from '@/components/landing/ConsultCtaBanner';
import Footer from '@/components/landing/Footer';
import AiChatWidget from '@/components/landing/AiChatWidget';
import ScrollReveal from '@/components/landing/ScrollReveal';
import { DewIcon } from '@/components/dewskill/DewIcon';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const site = await getSite();
  const brand = site.brandName || 'GiaSuTinHoc24h';
  return {
    title: `Blog & Thư viện Hướng dẫn Tin học | ${brand}`,
    description:
      'Tổng hợp bài viết hướng dẫn chuẩn SEO về lộ trình Tin học Lớp 1–12 SGK Kết nối tri thức, luyện thi MOS Word/Excel/PPT, IC3, CNTT Thông tư 03 và Tin học công sở.',
    alternates: {
      canonical: '/bai-viet',
    },
  };
}

export default async function ArticlesIndexPage({ searchParams }) {
  const [site, allPosters] = await Promise.all([
    getSite(),
    listPosters({ onlyPublished: true }),
  ]);

  const resolvedParams = searchParams ? await searchParams : {};
  const initialCategory = resolvedParams?.nhom || 'all';
  const initialQuery = resolvedParams?.q || '';
  const articlesWithGuides = allPosters.filter((p) => (p.content && p.content.length > 0) || p.slug);
  const registerUrl = lmsLink(site?.lmsUrl, 'start');

  return (
    <div className="min-h-screen bg-white text-[#374151]">
      <ScrollReveal />
      <WarmTutorHeader site={site} />

      <main>
        <PageHeroBanner
          badge="Blog & Thư viện hướng dẫn"
          badgeIcon="BookOpen"
          title="Tài liệu Tin học chuẩn lộ trình"
          accent="từ cơ bản đến chứng chỉ"
          subtitle="Tổng hợp bài hướng dẫn chi tiết theo từng chương trình: Lớp 1–12 SGK Kết nối tri thức, Chuyên khu MOS, Kỹ năng Sinh viên, Văn phòng Người đi làm và Ôn thi chứng chỉ."
          image="/showcase/hero-blog-library.png"
          imageAlt="Góc tự học Tin học với tài liệu hướng dẫn Excel, Word, PowerPoint"
          stats={[
            { value: `${articlesWithGuides.length}+`, label: 'Bài hướng dẫn' },
            { value: '5 nhóm', label: 'Chủ đề chính' },
            { value: 'Miễn phí', label: 'Đọc & thực hành' },
          ]}
          breadcrumbs={[{ label: 'Blog' }]}
          actions={
            <a
              href={registerUrl}
              className="edu-btn-fire inline-flex min-h-[46px] items-center justify-center gap-2 px-6 py-2.5 text-[14px]"
            >
              <DewIcon name="Sparkle" weight="fill" size={15} className="text-white" />
              <span>Học thử miễn phí trên LMS</span>
            </a>
          }
        />

        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <ArticlesCatalogClient
            articles={articlesWithGuides}
            initialCategory={initialCategory}
            initialQuery={initialQuery}
          />
        </div>

        <ConsultCtaBanner site={site} />
      </main>

      <Footer site={site} />
      <AiChatWidget lmsUrl={site.lmsUrl} />
    </div>
  );
}
