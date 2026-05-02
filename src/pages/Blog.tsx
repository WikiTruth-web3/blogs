import React, { useMemo } from 'react';
import { BlogHeader } from '@/components/sections/BlogHeader';
import { BlogGrid } from '@/components/sections/BlogGrid';
import Grid from '@/components/background/Grid';
import { useLanguage } from '@/contexts/LanguageContext';

import { useContent } from '@/hooks/useContent';

// EN Content
import { blogData as blogDataEn } from '@/content/content-en/blog';

// CN Content
import { blogData as blogDataCn } from '@/content/content-cn/blog';

const Blog: React.FC = () => {
    const { language } = useLanguage();
    const { allBlogs } = useContent();

    const blogData = useMemo(() => {
        if (language === 'zh') {
            return blogDataCn;
        }
        return blogDataEn;
    }, [language]);

    return (
        <div className="relative min-h-screen">
            <div className="absolute inset-0 -z-10 pointer-events-none">
                <Grid
                    variant= 'dots'
                    color="rgba(62, 187, 78, 0.1)"
                    size={30}
                    lineWidth={2}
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

            {/* Header */}
            <BlogHeader title={blogData.title} subtitle={blogData.subtitle} />

            {/* Grid */}
            <BlogGrid posts={allBlogs} />
        </div>
    );
};

export default Blog;