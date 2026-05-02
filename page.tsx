import type { Metadata } from 'next';
import HeroBanner from '@/components/home/HeroBanner';
import ContentRow from '@/components/home/ContentRow';
import LiveBattleWidget from '@/components/home/LiveBattleWidget';
import CreatorStrip from '@/components/home/CreatorStrip';
import CategoryPills from '@/components/home/CategoryPills';
import NewsTicker from '@/components/home/NewsTicker';
import {
  CONTINUE_WATCHING,
  TRENDING,
  FAMILY_PICKS,
  EMIRATI_STORIES,
  KIDS_CONTENT,
  SELF_DEVELOPMENT,
  SPORTS,
} from '@/data/content';

export const metadata: Metadata = {
  title: 'الرئيسية | ولفه',
};

export default function HomePage() {
  return (
    <div className="bg-obsidian-950 min-h-screen">
      {/* 1 ── Hero cinematic banner */}
      <HeroBanner />

      {/* 2 ── News ticker */}
      <NewsTicker />

      {/* 3 ── Category pills */}
      <div className="mt-4">
        <CategoryPills />
      </div>

      {/* 4 ── Continue Watching */}
      <ContentRow
        title="تابع المشاهدة"
        subtitle="من حيث توقفت"
        items={CONTINUE_WATCHING}
        accentColor="#d4a017"
        cardVariant="wide"
      />

      {/* 5 ── Live Battles */}
      <LiveBattleWidget />

      {/* 6 ── Trending */}
      <ContentRow
        title="الأكثر مشاهدة"
        subtitle="الأكثر شعبية هذا الأسبوع"
        items={TRENDING}
        accentColor="#e94560"
        showRanks
      />

      {/* 7 ── Creators strip */}
      <CreatorStrip />

      {/* 8 ── Emirati Stories */}
      <ContentRow
        title="قصص إماراتية"
        subtitle="من روح الوطن"
        items={EMIRATI_STORIES}
        accentColor="#1aab6d"
        badge="ولفه أصلي"
        cardVariant="featured"
      />

      {/* 9 ── Family Picks */}
      <ContentRow
        title="اختيارات العائلة"
        subtitle="للجميع — آمن ومناسب"
        items={FAMILY_PICKS}
        accentColor="#f7971e"
        cardVariant="default"
      />

      {/* 10 ── Kids Zone */}
      <section className="py-4 mx-4 md:mx-8 my-6 rounded-3xl overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0d2a1a 0%, #1a4d2e 100%)' }}>
        <div className="px-4 pt-2">
          <div dir="rtl" className="flex items-center gap-3 mb-1">
            <span className="text-2xl">🌟</span>
            <h2 className="font-display font-black text-white text-section">منطقة الأطفال</h2>
            <span className="px-2 py-0.5 bg-jade-500 rounded-full text-white text-[10px] font-bold">آمن 100%</span>
          </div>
          <p dir="rtl" className="text-jade-400 text-sm font-body mr-9 mb-2">محتوى تعليمي وترفيهي خالٍ من أي محتوى غير لائق</p>
        </div>
        <ContentRow
          title=""
          items={KIDS_CONTENT}
          accentColor="#38ef7d"
          cardVariant="default"
        />
      </section>

      {/* 11 ── Self Development */}
      <ContentRow
        title="تطوير الذات"
        subtitle="طوّر نفسك يوماً بيوم"
        items={SELF_DEVELOPMENT}
        accentColor="#8E2DE2"
        cardVariant="wide"
      />

      {/* 12 ── Sports */}
      <ContentRow
        title="الرياضة والانضباط"
        subtitle="روح الأبطال"
        items={SPORTS}
        accentColor="#e94560"
        cardVariant="default"
      />

      {/* Bottom padding for mobile tab bar */}
      <div className="h-8" />
    </div>
  );
}
