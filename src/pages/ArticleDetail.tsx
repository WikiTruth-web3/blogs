import React, { useEffect, useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Paragraph } from '@/components/base/paragraph';
import { Subtitle } from '@/components/base/subtitle';
import { Title} from '@/components/base/title';
import { useContent } from '@/hooks/useContent';
import Grid from '@/components/background/Grid';
import { BlogCard } from '@/components/custom/blogCard';

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();

  const { posts, recommendations, blogData } = useContent();

  const [activeSection, setActiveSection] = useState<string>('');

  const article = blogData.find((b) => b.id === id) || blogData[0]; // fallback to first if not found

  useEffect(() => {
    if (!article) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px' } // Adjust margins to trigger when section is near top
    );

    article.sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [article]);

  if (!article) {
    return <div className="min-h-screen flex items-center justify-center">Article not found</div>;
  }

  return (
    <div className="relative min-h-screen pt-24 pb-20">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <Grid
          variant="dots"
          color="rgba(62, 187, 78, 0.1)"
          size={25}
          lineWidth={1.5}
          opacity={1}
          enableMouseGlow
          glowColor="rgba(102, 157, 58, 0.7)"
          glowRadius={140}
          glowFadePercent={80}
          enableProjectionGlow
          projectionBlur={5}
          projectionOpacity={0.3}
          projectionColor="rgba(55, 145, 45)"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Main Content Area */}
          <div className="lg:w-3/4 flex flex-col space-y-12">
            
            {/* Article Header */}
            <div className="space-y-6">
              <Title size='lg' className='text-white' >
                {article.title}
              </Title>
              <Paragraph size='md' className='text-gray-400 gap' >
                {article.date} • {article.author}
              </Paragraph>
              {article.coverImage && (
                <div className="w-full h-64 md:h-96 rounded-xl overflow-hidden border border-white/10">
                  <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            {/* Article Sections */}
            <div className="space-y-16 text-gray-300 leading-relaxed text-lg">
              {article.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-32">
                  <Subtitle className='mb-4 text-text-light'>{section.title}</Subtitle>
                  <div dangerouslySetInnerHTML={{ __html: section.content }} className="space-y-4 text-text-body" />
                </section>
              ))}
            </div>

            {/* Recommendations (Bottom) */}
            <div className="pt-16 border-t border-white/10 mt-16">
              <h3 className="text-2xl font-bold text-white mb-8">
                {language === 'en' ? 'Recommended Articles' : '推荐文章'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map((post) => (
                  <BlogCard key={post.id} post={post} index={post.id} />
                ))}
              </div>
            </div>

          </div>

          {/* Right Sidebar - TOC */}
          <div className="lg:w-1/4 hidden lg:block border-l border-white/10 pl-6">
            <div className="sticky top-32 p-6 backdrop-blur-md">
              <h3 className="text-lg font-semibold text-text-body mb-4">
                {language === 'en' ? 'Table of Contents' : '目录'}
              </h3>
              <ul className="space-y-3">
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={`block text-sm transition-colors duration-200 ${
                        activeSection === section.id
                          ? 'text-primary/80 font-medium'
                          : 'text-gray-400 hover:text-white'
                      }`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;