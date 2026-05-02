import { useMemo } from 'react';
import { FileText } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { internalBlogsEn } from '@/content/content-en/internalBlogs';
import { internalBlogsCn } from '@/content/content-cn/internalBlogs';
import { postsData as postsEn, aiResearchData as aiEn, news as newsEn } from '@/content/content-en/outerlink';
import { postsData as postsCn, aiResearchData as aiCn, news as newsCn } from '@/content/content-cn/outerlink';
import { BlogPost } from '@/components/custom/blogCard';

export const useContent = () => {
    const { language } = useLanguage();

    const externalPostsEn = [...postsEn, ...aiEn, ...newsEn];
    const externalPostsCn = [...postsCn, ...aiCn, ...newsCn];
    const externalPosts = language === 'en' ? externalPostsEn : externalPostsCn;

    const blogData = language === 'en' ? internalBlogsEn : internalBlogsCn;

    const internalAsPosts: BlogPost[] = useMemo(() => {
        return blogData.map(blog => ({
            id: `internal-${blog.id}`,
            title: blog.title,
            excerpt: blog.excerpt,
            category: blog.category,
            date: blog.date,
            readTime: blog.readTime,
            img: blog.coverImage || '',
            icon: FileText,
            href: `/blogs/article/${blog.id}`,
            interlink: true,
        }));
    }, [blogData]);

    const allBlogs: BlogPost[] = useMemo(() => {
        return [...internalAsPosts, ...externalPosts];
    }, [internalAsPosts, externalPosts]);

    const recommendations = useMemo(() => {
        return externalPosts.slice(0, 3); // Take top 3 for recommendations
    }, [externalPosts]);

    return {
        posts: externalPosts, // Keep for backward compatibility if needed
        allBlogs,
        recommendations,
        blogData // Used by ArticleDetail
    }
}